"use client"
import * as React from "react";
import { IoClose } from "react-icons/io5";
import "./Header.css";
import { pdfjs } from "react-pdf";
import { Viewer } from "@react-pdf-viewer/core";
import { defaultLayoutPlugin } from "@react-pdf-viewer/default-layout";
// Import styles
import "@react-pdf-viewer/core/lib/styles/index.css";
import "@react-pdf-viewer/default-layout/lib/styles/index.css";
import { useRouter, useSearchParams } from "next/navigation";
import { Worker } from '@react-pdf-viewer/core';


// pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/legacy/build/pdf.worker.min.js`;

// pdfjs.GlobalWorkerOptions.workerSrc = `https://unpkg.com/pdfjs-dist@9.1.1/legacy/build/pdf.worker.min.mjs`;



export default function PdfModal({ data }) {

  const route = useRouter()
  // const navigate = useNavigate()
  const handleClose = () => {
    route.back()
  }
  const searchParams = useSearchParams()



  const url = searchParams.get("url")


  const defaultLayoutPluginInstance = defaultLayoutPlugin();

  // Generate dynamic worker URL
  const workerUrl = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.28/pdf.worker.min.js`;
  return (
    <div>

      <div >
        <div className="pdf-modal-upper">
          <IoClose onClick={() => handleClose()} className="pdf-close-icon" />
        </div>
        {url &&
          <Worker workerUrl="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js">
            <Viewer
              fileUrl={url}
              plugins={[defaultLayoutPluginInstance]}
            />
          </Worker>
        }
      </div>

    </div >
  );
}
