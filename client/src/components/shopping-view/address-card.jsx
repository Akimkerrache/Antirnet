import PropTypes from "prop-types";
import { Button } from "../ui/button";
import { Card, CardContent, CardFooter } from "../ui/card";
import { Label } from "../ui/label";

function AddressCard({
  addressInfo,
  handleDeleteAddress,
  handleEditAddress,
  setCurrentSelectedAddress,
  selectedId,
}) {
  return (
    <Card
      onClick={
        setCurrentSelectedAddress
          ? () => setCurrentSelectedAddress(addressInfo)
          : null
      }
      className={`cursor-pointer border-red-700 ${
        selectedId?._id === addressInfo?._id
          ? "border-green border-[4px]"
          : "border-black"
      }`}
    >
      <CardContent className="grid p-4 gap-4">
        {selectedId?._id !== addressInfo?._id && (
          <Label className="text-center  text-pink text-xs  font-bold border border-pink rounded-md p-1 w-full">
            Cliquer pour sélectionner cette adresse
          </Label>
        )}
        <Label>Address: {addressInfo?.address}</Label>
        <Label>City: {addressInfo?.city}</Label>
        <Label>postalCode: {addressInfo?.postalCode}</Label>
        <Label>Phone: {addressInfo?.phone}</Label>
        <Label>Note: {addressInfo?.note}</Label>
      </CardContent>
      <CardFooter className="p-3 flex justify-between text-xs">
        <Button onClick={() => handleEditAddress(addressInfo)}>
          Modifier ✏️
        </Button>
        <Button onClick={() => handleDeleteAddress(addressInfo)}>
          Supprimer 🗑️
        </Button>
      </CardFooter>
    </Card>
  );
}

AddressCard.propTypes = {
  addressInfo: PropTypes.shape({
    _id: PropTypes.string,
    address: PropTypes.string,
    city: PropTypes.string,
    postalCode: PropTypes.string,
    phone: PropTypes.string,
    note: PropTypes.string,
  }),
  handleDeleteAddress: PropTypes.func.isRequired,
  handleEditAddress: PropTypes.func.isRequired,
  setCurrentSelectedAddress: PropTypes.func,
  selectedId: PropTypes.shape({
    _id: PropTypes.string,
  }),
};

export default AddressCard;
