import ProductImageUpload from "@/components/admin-view/image-uploads";
import CommonForm from "@/components/common/form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Eye, Edit2, Share2, Trash2 } from "lucide-react"; // ← corrected icons
import { useToast } from "@/components/ui/use-toast";
import { addProductFormElements } from "@/config";
import {
  addNewProduct,
  deleteProduct,
  editProduct,
  fetchAllProducts,
} from "@/store/admin/products-slice";
import { fetchAllCategories } from "@/store/admin/category-slice";
import DataTable from "@/components/common/DataTable";
import { Fragment, useEffect, useState, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

// Initial form data (with purchasePrice)
const initialFormData = {
  title: "",
  description: [],
  category: "",
  brand: "",
  price: "",
  salePrice: "",
  purchasePrice: "", // ← NEW
  totalStock: "",
  promoType: "",
  averageReview: 0,
};

function AdminProducts() {
  const [openCreateProductsDialog, setOpenCreateProductsDialog] =
    useState(false);
  const [formData, setFormData] = useState(initialFormData);
  const [descriptionSections, setDescriptionSections] = useState([
    { title: "", content: "" },
  ]);
  const [uploadedImageUrls, setUploadedImageUrls] = useState([]);
  const [imageLoadingState, setImageLoadingState] = useState(false);
  const [currentEditedId, setCurrentEditedId] = useState(null);

  const { productList } = useSelector((state) => state.adminProducts);

  const { categoryList = [] } =
    useSelector((state) => state.adminCategory) || {};

  const dispatch = useDispatch();
  const { toast } = useToast();
  const navigate = useNavigate();

  const categoryMap = useMemo(() => {
    const map = {};
    categoryList.forEach((cat) => {
      map[cat._id] = cat.nameCat; // nameCat = nom affiché
    });
    return map;
  }, [categoryList]);

  const enrichedProducts = useMemo(() => {
    return (productList || []).map((product) => ({
      ...product,
      category: categoryMap[product.category] || product.category || "—",
    }));
  }, [productList, categoryMap]);

  // Handlers
  const handleView = (productId) => {
    navigate(`/admin/products/${productId}`);
  };

  const handleEdit = (product) => {
    setCurrentEditedId(product._id);
    setFormData({
      title: product.title,
      category: product.category,
      brand: product.brand,
      price: product.price?.toString() || "",
      salePrice: product.salePrice?.toString() || "",
      purchasePrice: product.purchasePrice?.toString() || "", // ← NEW
      totalStock: product.totalStock?.toString() || "",
      promoType: product.promoType || "",
      averageReview: product.averageReview || 0,
    });
    setDescriptionSections(
      product.description?.length > 0
        ? product.description
        : [{ title: "", content: "" }],
    );
    setUploadedImageUrls(product.images || []);
    setOpenCreateProductsDialog(true);
  };

  const handleDelete = (getCurrentProductId) => {
    dispatch(deleteProduct(getCurrentProductId)).then((data) => {
      if (data?.payload?.success) {
        dispatch(fetchAllProducts());
      }
    });
  };

  const onSubmit = (event) => {
    event.preventDefault();
    if (uploadedImageUrls.length === 0) {
      toast({ title: "Veuillez uploader au moins une image" });
      return;
    }

    const finalData = {
      ...formData,
      description: descriptionSections,
      images: uploadedImageUrls,
    };
    console.log(finalData);

    if (currentEditedId !== null) {
      dispatch(editProduct({ id: currentEditedId, formData: finalData })).then(
        (data) => {
          if (data?.payload?.success) {
            dispatch(fetchAllProducts());
            resetForm();
          }
        },
      );
    } else {
      dispatch(addNewProduct(finalData)).then((data) => {
        if (data?.payload?.success) {
          dispatch(fetchAllProducts());
          resetForm();
          toast({ title: "Produit ajouté avec succès" });
        }
      });
    }
  };

  const resetForm = () => {
    setFormData(initialFormData);
    setDescriptionSections([{ title: "", content: "" }]);
    setOpenCreateProductsDialog(false);
    setCurrentEditedId(null);
    setUploadedImageUrls([]);
  };

  const isFormValid = () => {
    return Object.keys(formData)
      .filter((key) => key !== "averageReview")
      .every((key) => formData[key] !== "");
  };

  // Fetch data
  useEffect(() => {
    dispatch(fetchAllProducts());
    dispatch(fetchAllCategories());
  }, [dispatch]);

  // Reusable columns (with purchasePrice)
  const columns = [
    {
      key: "photo",
      header: "Photo",
      render: (product) =>
        product.images?.[0] ? (
          <img
            src={product.images[0]}
            alt={product.title}
            className="w-12 h-12 object-cover rounded-md border"
          />
        ) : (
          <div className="w-12 h-12 bg-muted rounded-md flex items-center justify-center text-xs text-muted-foreground">
            No img
          </div>
        ),
    },
    { key: "title", header: "Nom" },
    {
      key: "description",
      header: "Description",
      render: (product) => (
        <div className="max-w-[180px] truncate text-sm text-muted-foreground">
          {product.description?.[0]?.title || "—"}
        </div>
      ),
    },
    { key: "category", header: "Catégorie" },
    { key: "brand", header: "Marque" },
    {
      key: "price",
      header: "Prix de vente",
      render: (product) => `${product.price || 0} DZD`,
    },
    {
      key: "purchasePrice",
      header: "Prix d'achat", // ← NEW
      render: (product) => `${product.purchasePrice || 0} DZD`,
    },
    { key: "totalStock", header: "Stock" },
    {
      key: "averageReview",
      header: "Avis",
      render: (product) => `${product.averageReview || 0} ★`,
    },
    {
      key: "promoType",
      header: "Promo",
      render: (product) => {
        if (!product.promoType)
          return <span className="text-muted-foreground">—</span>;
        const variant =
          product.promoType === "promoted"
            ? "default"
            : product.promoType === "todays_deal"
              ? "destructive"
              : "secondary";
        return (
          <Badge variant={variant}>{product.promoType.replace("_", " ")}</Badge>
        );
      },
    },
    {
      key: "actions",
      header: "Actions",
      render: (product) => (
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="sm"
            onClick={(e) => {
              e.stopPropagation();
              handleView(product._id);
            }}
          >
            <Eye className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={(e) => {
              e.stopPropagation();
              handleEdit(product);
            }}
          >
            <Edit2 className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={(e) => {
              e.stopPropagation();
              const url = `${window.location.origin}/shop/product/${product._id}`;
              navigator.clipboard
                .writeText(url)
                .then(() =>
                  toast({ title: "Lien copié dans le presse-papiers" }),
                );
            }}
          >
            <Share2 className="h-4 w-4" />
          </Button>
          <Button
            variant="destructive"
            size="sm"
            onClick={(e) => {
              e.stopPropagation();
              handleDelete(product._id);
            }}
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      ),
    },
  ];

  const updatedFormElements = addProductFormElements
    .map((item) =>
      item.name === "category"
        ? {
            ...item,
            options: categoryList?.map((cat) => ({
              id: cat._id,
              label: cat.nameCat,
            })),
          }
        : item,
    )
    .concat([
      // ← NEW: Purchase Price field (added dynamically)
      {
        label: "Prix d'achat (DZD)",
        name: "purchasePrice",
        componentType: "input",
        type: "number",
        placeholder: "Entrez le prix d'achat",
      },
    ]);

  return (
    <Fragment>
      {/* Reusable advanced table */}
      <DataTable
        data={enrichedProducts || []}
        columns={columns}
        searchPlaceholder="Rechercher par nom de produit..."
        filterKey="title"
        itemsPerPage={5}
        addButtonLabel="Ajouter un produit"
        onAddClick={() => setOpenCreateProductsDialog(true)}
      />

      {/* Add / Edit Sheet */}
      <Sheet
        open={openCreateProductsDialog}
        onOpenChange={(open) => {
          if (!open) resetForm();
        }}
      >
        <SheetContent side="right" className="overflow-auto">
          <SheetHeader>
            <SheetTitle>
              {currentEditedId !== null
                ? "Modifier le produit"
                : "Ajouter un nouveau produit"}
            </SheetTitle>
          </SheetHeader>

          <ProductImageUpload
            uploadedImageUrls={uploadedImageUrls}
            setUploadedImageUrls={setUploadedImageUrls}
            setImageLoadingState={setImageLoadingState}
            imageLoadingState={imageLoadingState}
            isEditMode={currentEditedId !== null}
          />

          {/* Description sections */}
          <div className="mt-6 space-y-4">
            <h3 className="text-lg font-bold">Sections de description</h3>
            {descriptionSections.map((section, index) => (
              <div key={index} className="border p-4 rounded-lg space-y-3">
                <Input
                  placeholder="Titre de la section"
                  value={section.title}
                  onChange={(e) =>
                    setDescriptionSections((prev) =>
                      prev.map((item, i) =>
                        i === index ? { ...item, title: e.target.value } : item,
                      ),
                    )
                  }
                />
                <Textarea
                  placeholder="Écrivez chaque point sur une nouvelle ligne"
                  value={section.content}
                  onChange={(e) =>
                    setDescriptionSections((prev) =>
                      prev.map((item, i) =>
                        i === index
                          ? { ...item, content: e.target.value }
                          : item,
                      ),
                    )
                  }
                />
                <p className="text-xs text-muted-foreground">
                  💡 Appuyez sur Entrée après chaque phrase pour créer une
                  nouvelle ligne.
                </p>
                {descriptionSections.length > 1 && (
                  <Button
                    type="button"
                    variant="destructive"
                    onClick={() =>
                      setDescriptionSections(
                        descriptionSections.filter((_, i) => i !== index),
                      )
                    }
                  >
                    Supprimer la section
                  </Button>
                )}
              </div>
            ))}
            <Button
              type="button"
              onClick={() =>
                setDescriptionSections([
                  ...descriptionSections,
                  { title: "", content: "" },
                ])
              }
            >
              Ajouter une section
            </Button>
          </div>

          <div className="py-6">
            <CommonForm
              onSubmit={onSubmit}
              formData={formData}
              setFormData={setFormData}
              buttonText={currentEditedId !== null ? "Modifier" : "Ajouter"}
              formControls={updatedFormElements}
              isBtnDisabled={!isFormValid()}
            />
          </div>
        </SheetContent>
      </Sheet>
    </Fragment>
  );
}

export default AdminProducts;
