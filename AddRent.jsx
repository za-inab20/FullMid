import { Container } from "reactstrap"
import { Formik, Form, Field, ErrorMessage } from "formik"
import { useDispatch } from "react-redux"
import * as yup from "yup"
import { addThunk } from "./features/rentSlice.jsx"

export default function AddRent() {
    const dispatch = useDispatch()

    const initialValues = {
        rentId: "",
        ownerName: "",
        propertyType: "Apartment",
        rentAmount: "",
        city: "",
        locLat: "",
        locLng: ""
    }

    const validationSchema = yup.object(
        {
            rentId: yup.number("Only number allowed !").required("Rent Id cant be empty !"),
            ownerName: yup.string().min(3, "Minimum 3 letters !").required("Owner Name cant be empty !"),
            rentAmount: yup.number("Only number allowed !").min(50, "50 is the least value !").required("Rent Amount cant be empty !"),
            city: yup.string().required("City cant be empty !"),
            locLat: yup.number("Only number allowed !").min(-90, "Between -90 and 90 !").max(90, "Between -90 and 90 !").required("Latitude cant be empty !"),
            locLng: yup.number("Only number allowed !").min(-180, "Between -180 and 180 !").max(180, "Between -180 and 180 !").required("Longitude cant be empty !")
        }
    )

    // Location Based Service: get the device position and put it inside the form
    const getLocation = (setFieldValue) => {
        if(navigator.geolocation){
            navigator.geolocation.getCurrentPosition(
                (pos) => {
                    setFieldValue("locLat", pos.coords.latitude)
                    setFieldValue("locLng", pos.coords.longitude)
                }
            )
        }else{
            alert("Browser does not support geolocation!")
        }
    }

    const handleSubmit = (values, { resetForm }) => {
        dispatch(addThunk(values))
        // Reset the form after submission
        resetForm()
    }

    return (
        <>
            <Container>
                <div className="container mt-4">
                    <h2 className="text-primary mb-4">Add Rent</h2>

                    <Formik
                        initialValues={initialValues}
                        validationSchema={validationSchema}
                        onSubmit={handleSubmit}
                    >
                        {/* function as a child, so we can use setFieldValue for the location button */}
                        {({ setFieldValue }) => (
                            <Form className="card p-4 shadow">

                                <div className="row p-3">
                                    <div className="col-6">
                                        <label className="form-label">Rent Id</label>
                                        <Field
                                            name="rentId"
                                            type="number"
                                            className="form-control"
                                        />
                                        <ErrorMessage name="rentId" component="p" className="text-danger" />
                                    </div>
                                    <div className="col-6">
                                        <label className="form-label">Owner Name</label>
                                        <Field
                                            name="ownerName"
                                            type="text"
                                            className="form-control"
                                        />
                                        <ErrorMessage name="ownerName" component="p" className="text-danger" />
                                    </div>
                                </div>

                                <div className="row p-3">
                                    <div className="col-4">
                                        <label className="form-label">Property Type</label>
                                        <Field
                                            name="propertyType"
                                            as="select"
                                            className="form-select"
                                        >
                                            <option value="Apartment">Apartment</option>
                                            <option value="Villa">Villa</option>
                                            <option value="Shop">Shop</option>
                                        </Field>
                                    </div>
                                    <div className="col-4">
                                        <label className="form-label">Rent Amount (OMR)</label>
                                        <Field
                                            name="rentAmount"
                                            type="number"
                                            className="form-control"
                                        />
                                        <ErrorMessage name="rentAmount" component="p" className="text-danger" />
                                    </div>
                                    <div className="col-4">
                                        <label className="form-label">City</label>
                                        <Field
                                            name="city"
                                            type="text"
                                            className="form-control"
                                        />
                                        <ErrorMessage name="city" component="p" className="text-danger" />
                                    </div>
                                </div>

                                <div className="row p-3">
                                    <div className="col-4">
                                        <label className="form-label">Latitude</label>
                                        <Field
                                            name="locLat"
                                            type="number"
                                            step="any"
                                            className="form-control"
                                        />
                                        <ErrorMessage name="locLat" component="p" className="text-danger" />
                                    </div>
                                    <div className="col-4">
                                        <label className="form-label">Longitude</label>
                                        <Field
                                            name="locLng"
                                            type="number"
                                            step="any"
                                            className="form-control"
                                        />
                                        <ErrorMessage name="locLng" component="p" className="text-danger" />
                                    </div>
                                    <div className="col-4 d-flex align-items-end">
                                        {/* type="button" so it does not submit the form */}
                                        <button
                                            type="button"
                                            className="btn btn-secondary"
                                            onClick={() => getLocation(setFieldValue)}
                                        >
                                            Get My Location
                                        </button>
                                    </div>
                                </div>

                                <div className="p-3">
                                    <button
                                        type="submit"
                                        className="btn btn-primary"
                                    >
                                        Add Rent
                                    </button>
                                </div>

                            </Form>
                        )}
                    </Formik>
                </div>
            </Container>
        </>
    )
}
