import {
  GET_ALL_ALERT_DATA,
  GET_ALL_BANNER_DATA,
  GET_ALL_CATEGORY_DATA,
} from "@/api/url_helper";
import Footer from "@/components/Footer/Footer";
import NavBar from "@/components/NavBar/NavBar";
import { BACKEND_URL } from "@/lib/utils";
import DiwaliHeader from "@/store_page/header/DiwaliHeader";
import Header from "@/store_page/header/Header";
import { cookies } from "next/headers";

export default async function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  const cookieStore = cookies();
  const token = cookieStore.get("token");

  const resAlert = await fetch(`${BACKEND_URL}/${GET_ALL_ALERT_DATA}`, {
    cache: "no-store",
  });
  const resAlertData = await resAlert.json();

  const resCategory = await fetch(`${BACKEND_URL}/${GET_ALL_CATEGORY_DATA}`, {
    cache: "no-store",
  });
  const resCategoryData = await resCategory.json();

  const resBanner = await fetch(
    `${BACKEND_URL}/${GET_ALL_BANNER_DATA}?bannerType=WEB`,
    {
      cache: "no-store",
    }
  );
  const resBannerData = await resBanner.json();
  return (
    <>
      <NavBar
        searchPage=""
        storeAlert={resAlertData.data}
        token={token ? token.value : ""}
      />
      <div className="storepage_wrapper">
        {/* <Header
          from=""
          dataCategory={resCategoryData.data}
          dataBanner={resBannerData.data}
        /> */}

        <DiwaliHeader
          from=""
          dataCategory={resCategoryData.data}
          dataBanner={resBannerData.data}
        />

        {children}
      </div>
      <Footer />
    </>
  );
}
