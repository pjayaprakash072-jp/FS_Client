import { useState } from "react";
import { useNavigate } from "react-router-dom";
import useLocation from "../../context/useLocation";
import addressService from "./../../services/addressService";
import { getErrorMessage } from "../../utils/api";
import LocationPicker from "../../components/Location/LocationPicker";
import AddressForm from "./AddressForm";

const initial = {
  label: "Home",
  fullName: "",
  phone: "",
  addressLine1: "",
  addressLine2: "",
  city: "",
  state: "",
  pincode: "",
  latitude: null,
  longitude: null,
  isDefault: false,
};
const AddAddress = () => {
  const navigate = useNavigate();
  const { useCurrentLocation } = useLocation();
  const [showMap, setShowMap] = useState(false);
  const [form, setForm] = useState(initial);
  const [busy, setBusy] = useState(false);
  const [locationLoading, setLocationLoading] = useState(false);
  const [error, setError] = useState("");

  const change = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => {
      return {
        ...prev,
        [name]: type === "checkbox" ? checked : value,
      };
    });
  };

  // Reverse GeoCoding
  const getAddressFromCorodinates = async (latitude, longitude) => {
    const response = await fetch(
      `https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json`,
    );
    if (!response.ok) {
      throw new Error("Unable to find addrss for this locations");
    }
    const data = await response.json();
    return data;
  };

  const applyLocation = async ({ latitude, longitude }) => {
    try {
      setLocationLoading(true);
      setError("");
      setForm((prev) => ({
        ...prev,
        latitude,
        longitude,
      }));
      const data = await getAddressFromCorodinates(latitude, longitude);
      const address = data.address || {};
      setForm((prev) => ({
        ...prev,
        latitude,
        longitude,
        addressLine1: [address.house_number, address.road]
          .filter(Boolean)
          .join(","),
        addressLine2: [
          address.suburb,
          address.neighbourhood,
          address.residential,
        ]
          .filter(Boolean)
          .join(", "),
        city: address.city || address.town || address.municipality || "",
        state: address.state || "",
        pincode: address.postcode || "",
      }));
    } catch (error) {
      console.log(error);
      setError(
        "Location selected,but address details could not be loaded. you can enter the address manually ",
      );
    } finally {
      setLocationLoading(false);
    }
  };
  const handleUseCurrentLocation = async () => {
    try {
      setError("");
      const currentLocation = await useCurrentLocation();
      await applyLocation(currentLocation);
    } catch (error) {
      console.log(error);
      setError("unable to get current location, Please allow location access");
    }
  };

  const handleMapLocation = async (location) => {
    await applyLocation(location);
  };

  const submit = async (e) => {
    e.preventDefault();
    console.log(form);
    try {
      setBusy(true);
      setError("");
      if (form.longitude === null || form.latitude === null) {
        setError("Please select your current locaiton");
        return;
      }
      console.log("Final address being sent:", form);

      const response = await addressService.create(form);
      console.log("Address Created", response);
      navigate("/profile/addresses");
    } catch (error) {
      setError(getErrorMessage(error));
    } finally {
      setBusy(false);
    }
  };
  return (
<section className="section">
    <div className="section-heading">
        <div>
            <p className="section-eyebrow">MY ACCOUNT</p>
            <h1 className="section-title">Add Delivery Address</h1>
            <p className="section-description">
                Save your delivery location to make ordering your favourite food easier.
            </p>
        </div>
    </div>

    {error && <div className="error">{error}</div>}

    <div className="location-choose">
        <div className="section-heading">
            <div>
                <p className="section-eyebrow">CHOOSE LOCATION</p>
                <h2 className="section-title">Set Your Delivery Location</h2>
                <p className="section-description">
                    Use your current location or select your preferred location on the map.
                </p>
            </div>
        </div>

        <button
            className="button primary full"
            type="button"
            disabled={locationLoading}
            onClick={handleUseCurrentLocation}
        >
            {locationLoading ? "Getting Location..." : "📍 Use Current Location"}
        </button>

        <button
            className="button primary full"
            type="button"
            onClick={() => setShowMap(true)}
        >
            Select on Map
        </button>
    </div>

    {form.latitude != null && form.longitude != null && (
        <div className="location-top">
            <p className="section-eyebrow">SELECTED LOCATION</p>
            <p>
                <strong>Latitude:</strong> {form.latitude.toFixed(6)}
            </p>
            <p>
                <strong>Longitude:</strong> {form.longitude.toFixed(6)}
            </p>
        </div>
    )}

    {showMap ? (
        <LocationPicker
            initialLocation={
                form.latitude != null && form.longitude != null
                    ? {
                        latitude: form.latitude,
                        longitude: form.longitude
                    }
                    : null
            }
            onSelect={handleMapLocation}
            onClose={() => setShowMap(false)}
        />
    ) : (
        <div className="address-form-section">
            <div className="section-heading">
                <div>
                    <p className="section-eyebrow">DELIVERY DETAILS</p>
                    <h2 className="section-title">Address Information</h2>
                    <p className="section-description">
                        Enter your details so we can deliver your order to the right place.
                    </p>
                </div>
            </div>

            <AddressForm
                form={form}
                change={change}
                submit={submit}
                busy={busy}
            />
        </div>
    )}
</section>
  );
};

export default AddAddress;
