import React, { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import axios from 'axios';

export const HangszerListPage = () => {
    const [hangszerek, setHangszerek] = useState([]);
    const [isFetchPending, setFetchPending] = useState(false);

    useEffect(() => {
        setFetchPending(true);

        axios
            .get("http://localhost:3001/instruments")
            .then((response) => {
                setHangszerek(response.data);
            })
            .catch(console.log)
            .finally(() => setFetchPending(false));
    }, []);

    return (
        <div className="p-5 m-auto text-center content bg-ivory">
            {isFetchPending ? (
                <div className="spinner-border"></div>
            ) : (
                <div>
                    <h2> Hangszerek </h2>
                    {hangszerek.map((hangszer, index) => (
                        <div className="card col-sm-3 d-inline-block m-1 p-2" key={index}>
                            <p className="text-dark">Hangszer neve: {hangszer.name}</p>
                            <p className="text-danger">Hangszer brandje: {hangszer.brand}</p>
                            <p className="text-danger">Ára: {hangszer.price}</p>
                            <p className="text-danger">Darabszáma: {hangszer.quantity}</p>
                            <div className="card-body">
                                <br />
                                <NavLink to={"/hangszer/" + hangszer.id}>
                                    <img alt={hangszer.name}
                                        className="img-fluid"
                                        style={{ maxHeight: 200 }}
                                        src={hangszer.imageURL || "https://placehold.co/400x800"} />
                                </NavLink>
                                <br />
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}