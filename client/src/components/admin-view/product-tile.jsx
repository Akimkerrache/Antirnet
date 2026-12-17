import PropTypes from "prop-types";
import { Button } from "../ui/button";
import { Card, CardContent, CardFooter } from "../ui/card";
import { Share2 } from "lucide-react";
import toast from "react-hot-toast";

function AdminProductTile({
  product,
  setFormData,
  setOpenCreateProductsDialog,
  setCurrentEditedId,
  handleDelete,
  setUploadedImageUrls,
  setDescriptionSections,
}) {

  function handleEdit() {
    setCurrentEditedId(product._id)
    setFormData(product)
    setUploadedImageUrls(product.images || [])
    // CLONE PROFOND pour éviter erreur read-only
    //Clone profond (deep clone) : copie tous les niveaux,
    // donc modification de la copie n'affecte pas l'original.
    const clonedDescription =
      product.description && product.description.length > 0
        ? product.description.map((section) => ({
            title: section.title,
            content: section.content,
          }))
        : [{ title: '', content: '' }]

    setDescriptionSections(clonedDescription)
    setOpenCreateProductsDialog(true)
  }
  const handleShare = () => {
    const doctorLink = `${window.location.origin}/order/${product?._id}`
    navigator.clipboard
      .writeText(doctorLink)
      .then(() => {
        toast.success('Lien copié avec succès - تم نسخ الرابط بنجاح')
      })
      .catch(() => {
        toast.error('Failed to copy link')
      })
  }
  return (
    <>
      <Card className="w-full max-w-sm mx-auto">
        <div>
          <div className="relative">
            <img
              src={product?.images?.[0]}
              alt={product?.title}
              className="w-full h-[300px] object-cover rounded-t-lg"
            />
            <Button
              variant="outline"
              size="icon"
              onClick={handleShare}
              className="absolute top-2 right-2">
              <Share2 size={18} />
            </Button>
          </div>
          <CardContent>
            <h2 className="text-xl font-bold mb-2 mt-2">{product?.title}</h2>
            <div className="flex justify-between items-center mb-2">
              <span
                className={`${
                  product?.salePrice > 0 ? 'line-through' : ''
                } text-lg font-semibold text-primary`}>
                {product?.price} DZD
              </span>
              {product?.salePrice > 0 ? (
                <span className="text-lg font-bold">
                  {product?.salePrice} DZD
                </span>
              ) : null}
            </div>
          </CardContent>
          <CardFooter className="flex justify-between items-center">
            <Button
              onClick={() => { handleEdit(product)}}>
              Edit
            </Button>
            <Button onClick={() => handleDelete(product?._id)}>Delete</Button>
          </CardFooter>
        </div>
      </Card>
    </>
  )
}

AdminProductTile.propTypes = {
  product: PropTypes.shape({
    _id: PropTypes.string,
    images: PropTypes.arrayOf(PropTypes.string),
    title: PropTypes.string,
    price: PropTypes.number,
    salePrice: PropTypes.number,
    description: PropTypes.array,
  }),
  setFormData: PropTypes.func.isRequired,
  setOpenCreateProductsDialog: PropTypes.func.isRequired,
  setCurrentEditedId: PropTypes.func.isRequired,
  handleDelete: PropTypes.func.isRequired,
  setUploadedImageUrls: PropTypes.func.isRequired,
  setDescriptionSections: PropTypes.func.isRequired,
}

export default AdminProductTile;
