import PropTypes from "prop-types";
import { Label } from "../ui/label";
import { Checkbox } from "../ui/checkbox";
import { useTranslation } from "react-i18next";

function ProductFilter({ filters, handleFilter, categories }) {
  const { t } = useTranslation();
  return (
    <div className="w-full">
      {/* Hide this header on desktop sidebar since Listing.jsx handles it */}
      <div className="hidden md:block p-4 border-b">
        <h2 className="text-lg font-extrabold">{t("listing.filters")}</h2>
      </div>

      <div className="p-4 md:p-0 space-y-4">
        <div>
          <h3 className="text-base font-bold mb-3">{t("listing.category")}</h3>
          <div className="grid gap-3">
            {categories &&
              categories.map((category) => (
                <Label
                  key={category._id}
                  className="flex font-medium items-center gap-3 cursor-pointer hover:text-primary transition-colors"
                >
                  <Checkbox
                    checked={filters?.category?.includes(category._id) || false}
                    onCheckedChange={() =>
                      handleFilter("category", category._id)
                    }
                  />
                  {category.nameCat}
                </Label>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
}

ProductFilter.propTypes = {
  filters: PropTypes.shape({
    category: PropTypes.arrayOf(PropTypes.string),
  }),
  handleFilter: PropTypes.func.isRequired,
  categories: PropTypes.arrayOf(
    PropTypes.shape({
      _id: PropTypes.string.isRequired,
      nameCat: PropTypes.string.isRequired,
    }),
  ),
};

export default ProductFilter;
