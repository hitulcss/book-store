import React, { useEffect, useState } from "react";
import "./Search_Popup.css";
import { AiOutlineSearch } from "react-icons/ai";
import CloseIcon from "@mui/icons-material/Close";
import { useRouter } from "next/navigation";

const Search_Popup = ({ searchResult, setIsOpen }) => {
  const route=useRouter()
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    if (searchResult) {
      setLoading(false);
    }
  }, [searchResult]);
  return (
    <>
      <div className="search_wrapper">
        <div className="search_container">
          <div className="search_upper">
            <div>
              {" "}
              {searchResult?.data?.length == 0 ? (
                <p>Recent Searches</p>
              ) : (
                <p>Results</p>
              )}
            </div>

            <CloseIcon
              fontSize="small"
              sx={{
                position: "absolute",
                right: "-1%",
                top: "3%",
                cursor: "pointer",
              }}
              onClick={() => setIsOpen(false)}
            />
          </div>
          <div className="search_lower">
            {loading
              ? "Search..."
              : searchResult?.data?.length > 0
                ? searchResult?.data?.map((item, index) => {
                  const encoded = btoa(item?.id);
                  return (
                    <p
                      key={index}
                      onClick={() =>
                        route.push(`/product/${item?.slug}`)
                      }
                    >
                      {searchResult?.data?.length == 0 && <AiOutlineSearch />}
                      <span>{item?.title}</span>
                    </p>
                  );
                })
                : "No Data Found"}
          </div>
        </div>
      </div>
    </>
  );
};

export default Search_Popup;
