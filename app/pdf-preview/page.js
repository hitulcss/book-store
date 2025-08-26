import PdfModal from "@/components/book_details/book_details_header/PdfModal"
import { Suspense } from 'react'


const page = () => {
    return (
        <Suspense>
            <PdfModal />
        </Suspense>
    )
}

export default page