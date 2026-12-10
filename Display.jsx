import { useEffect } from "react"
import { useDispatch, useSelector } from "react-redux"
import { Container, Table, Badge, Spinner } from "reactstrap"
import { readThunk, updateThunk, deleteThunk } from "./features/rentSlice.jsx"

export default function Display() {
    const rentData = useSelector((state) => state.rent.properties)
    const isLoading = useSelector((state) => state.rent.isLoading)
    const msg = useSelector((state) => state.rent.msg)
    const dispatch = useDispatch()

    useEffect(
        () => {
            dispatch(readThunk())
        }, [dispatch]
    )

    const handleDelete = (id) => {
        dispatch(deleteThunk(id))
    }

    // simplest update: ask for the new amount with prompt
    const handleUpdate = (p) => {
        const newAmount = prompt("New rent amount:", p.rentAmount)
        if(newAmount){
            dispatch(updateThunk({id: p._id, data: {rentAmount: Number(newAmount)}}))
        }
    }

    return (
        <>
            <Container>
                <div className="container mt-4">
                    <h2 className="text-primary mb-2">Rents</h2>
                    <p className="text-muted">{msg}</p>

                    {
                        isLoading &&
                        <>
                            <div className="text-center">
                                <Spinner color="primary">Loading...</Spinner>
                            </div>
                        </>
                    }

                    <Table className="table-bordered table-striped">
                        <thead className="table-dark">
                            <tr>
                                <th>#</th>
                                <th>RENT ID</th>
                                <th>OWNER</th>
                                <th>TYPE</th>
                                <th>RENT</th>
                                <th>YEARLY RENT</th>
                                <th>CITY</th>
                                <th>MAP</th>
                                <th></th>
                            </tr>
                        </thead>
                        <tbody>
                            {
                                rentData.map(
                                    (p, index) => {
                                        return (
                                            <>
                                                <tr>
                                                    <td>{index + 1}</td>
                                                    <td>{p.rentId}</td>
                                                    <td>{p.ownerName}</td>
                                                    <td>{p.propertyType}</td>
                                                    <td>
                                                        {p.rentAmount} OMR {
                                                            (p.rentAmount > 500) ? <Badge color="danger">Expensive</Badge> : <Badge color="success">Affordable</Badge>
                                                        }
                                                    </td>
                                                    <td>{p.rentAmount * 12} OMR</td>
                                                    <td>{p.city}</td>
                                                    <td>
                                                        <iframe width="250px" height="150px" src={`https://maps.google.com/maps?q=${p.locLat}, ${p.locLng}&output=embed`} />
                                                    </td>
                                                    <td>
                                                        <button className="btn btn-warning me-2" onClick={() => handleUpdate(p)}>Edit</button>
                                                        <button className="btn btn-danger" onClick={() => handleDelete(p._id)}>Delete</button>
                                                    </td>
                                                </tr>
                                            </>
                                        )
                                    }
                                )
                            }
                        </tbody>
                    </Table>
                </div>
            </Container>
        </>
    )
}
