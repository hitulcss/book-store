import React from "react";
import "./KeyFeatures.css";
import Wrapper from "../../../components/Wrapper/Wrapper";

const DescriptionPage = ({ product }) => {
    return (
        <>
            <Wrapper>
                <div className="keyfeature_container">
                    <h1

                        style={{ textAlign: 'start', marginBottom: '20px' }}>Key features</h1>
                    <div
                        dangerouslySetInnerHTML={{ __html: product?.keyFeature }}
                    />
                    <div className="description_box">
                        <div className="box_mid">
                        </div>
                    </div>
                </div>
            </Wrapper>
        </>
    );
};

export default DescriptionPage;
