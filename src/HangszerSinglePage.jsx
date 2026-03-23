import React, { useState, useEffect } from 'react';
import { useParams, NavLink } from 'react-router-dom';
import axios from "axios";

export const HangszerSinglePage =()=> {

    const params = useParams();
    const id = params.hangszerId;
    const[hangszer,setHangszer] = useState([]);
    const[isPending, setPending] = useState(false);
    useEffect(() => {
        setPending(true);
        (async () => {
            try {
        const res= await axios.get(`http://localhost:3001/instruments/${id}`);
            setHangszer(res.data);
        }
        catch(error) {
            console.log(error);
        }
        finally {
            setPending(false);
        }
    })
    ();
 }, [id]);

    return (
        <div className="p-5 m-auto text-center content bg-lavender">
            {isPending || !hangszer.id ? (
                <div className="spinner-border"></div>
            ) : (
                            <div className="card p-3">
                                <div className="card-body">
                                <h5 className="card-title">Hangszer neve: {hangszer.name}</h5>
                                <div className="lead">Hangszer brand: {hangszer.brand}</div>
                                <div className="lead">Hangszer ár: {hangszer.price}</div>
                                <div className="lead">Hangszer darabszáma: {hangszer.quantity}</div>
                                {/* Feltételes NavLink az abszolút URL-hez */}
                                <NavLink key={hangszer.id} to={"/hangszer/" + hangszer.id}>
                                    <img alt={hangszer.name}
                                        className="img-fluid"
                                        style={{ maxHeight: 200 }}
                                        src={hangszer.imageURL ? hangszer.imageURL :
                                            "https://placehold.co/400x800"} /></NavLink>
                                <br />
                                  </div>
                                  <div><NavLink to="/"><i className="bi bi-backspace"></i></NavLink></div>   
                            </div>
                        
                    )}
                </div>
            );
}
