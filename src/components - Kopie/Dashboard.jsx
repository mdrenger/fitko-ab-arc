import CardDashboard from '@components/CardDashboard';
import {ErrorBox} from "@site/src/components/ErrorBox";
import React, {useEffect, useState} from "react";

const initialState = {
    "dev": {
        "delivery-service": "-",
        "delivery-service-config": "-",
        "oauth": "-",
        "oauth-latest": "-",
        "ssp": "-",
        "ssp-config": "-",
        "submission-api": "-",
        "destination-api": "-"
    },
    "prod": {
        "delivery-service": "-",
        "delivery-service-config": "-",
        "oauth": "-",
        "oauth-latest": "14.4",
        "routing-api": "-",
        "routing-service": "-",
        "ssp": "-",
        "ssp-config": "-",
        "submission-api": "-",
        "destination-api": "-"
    },
    "stage": {
        "delivery-service": "-",
        "delivery-service-config": "-",
        "oauth": "-",
        "oauth-latest": "-",
        "ssp": "-",
        "ssp-config": "2.0.3",
        "submission-api": "-",
        "destination-api": "-"
    },
    "test": {
        "delivery-service": "-",
        "delivery-service-config": "-",
        "oauth": "-",
        "oauth-latest": "-",
        "routing-api": "-",
        "routing-service": "-",
        "ssp": "-",
        "ssp-config": "-",
        "submission-api": "-",
        "destination-api": "-"
    }
};

function Dashboard() {
    const [error, setError] = useState(null);
    const [data, setData] = useState(initialState);
    const [dataForNetSdk, setDataForNetSdk] = useState([]);
    const [dataForJavaSdk, setDataForJavaSdk] = useState([]);
    const [dataForJavascriptSdk, setDataForJavascriptSdk] = useState([]);
    const [dataForFITConnectTools, setDataForFITConnectTools] = useState([]);

    useEffect(() => {
        fetch("https://dashboard.fit-connect.fitko.dev/api/v1/versions")
            .then(res => res.json())
            .then((dataReceived) => {
                setData(dataReceived);
            })
            .catch((err) => {
                console.error(err);
                setError(err);
            });

        fetch("https://git.fitko.de/api/v4/projects/116/repository/tags?order_by=updated")
            .then(res => res.json())
            .then((dataReceived) => {
                setDataForNetSdk(dataReceived[0].name);
            })
            .catch((err) => {
                console.error(err);
                setError(err);
            });

        fetch('https://git.fitko.de/api/v4/projects/117/repository/tags?order_by=updated')
            .then(res => res.json())
            .then((dataReceived) => {
                setDataForJavaSdk(dataReceived[0].name);
            })
            .catch((err) => {
                console.error(err);
                setError(err);
            });

        fetch('https://git.fitko.de/api/v4/projects/118/repository/tags?order_by=updated')
            .then(res => res.json())
            .then((dataReceived) => {
                setDataForJavascriptSdk(dataReceived[0].name);
            })
            .catch((err) => {
                console.error(err);
                setError(err);
            });

        fetch('https://git.fitko.de/api/v4/projects/61/repository/tags?order_by=updated')
            .then(res => res.json())
            .then((dataReceived) => {
                setDataForFITConnectTools(dataReceived[0].name);
            })
            .catch((err) => {
                console.error(err);
                setError(err);
            });
    }, []);

    return (
        <div>
            {
                error && <ErrorBox caption="Fehler beim Abruf" message={error.message} />
            }

            <h2>SDKs und Entwicklungstools</h2>
            <p>Die folgende Übersicht zeigt die Versionen der aktuell deployten Software Development Kits (SDKs) für
                FIT-Connect sowie die Versionen der Entwicklungstools.</p>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 gap-5">
                <CardDashboard title=".NET-SDK" version={dataForNetSdk}/>
                <CardDashboard title="Java-SDK" version={dataForJavaSdk}/>
                <CardDashboard title="JavaScript-SDK" version={dataForJavascriptSdk}/>
                <CardDashboard title="Python Scripts" version={dataForFITConnectTools}/>
            </div>

            <h2 className="mt-12 mb-6">Komponenten</h2>

            <p>
                Die folgende Übersicht zeigt die Versionen der aktuell deployten Dienste in den einzelnen
                <a href="https://docs.fitko.de/fit-connect/docs/getting-started/environments"> Umgebungen </a>
                der FIT-Connect-Infrastruktur. <br/>

                Die Seite <a href="https://docs.fitko.de/fit-connect/docs/changelog">Changelog</a> informiert Sie
                über Details zu den verschiedenen Versionen der Dienste.
            </p>


            {
                ['prod', 'stage', 'test', 'dev'].map((env) => {
                    return (
                        <div key={env} id={`env-${env}`}>
                            <h3>{env.toUpperCase()} Umgebung</h3>
                            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 gap-5 mb-12">
                                <CardDashboard title="Zustelldienst" version={data[env]['delivery-service']}/>
                                <CardDashboard title="Submission API" version={data[env]['submission-api']}/>
                                <CardDashboard title="Destination API" version={data[env]['destination-api']}/>
                                <CardDashboard title="Self-Service-Portal" version={data[env].ssp}/>
                                <CardDashboard title="Authentifizierungs-dienst" version={data[env].oauth}/>
                                <CardDashboard title="Routingdienst" version={data[env]['routing-service']}/>
                                <CardDashboard title="Routing API" version={data[env]['routing-api']}/>
                            </div>
                        </div>
                    );
                })
            }
        </div>

    );
}

export default Dashboard;



