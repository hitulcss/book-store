import {
    EmailIcon,
    EmailShareButton,
    FacebookIcon,
    FacebookMessengerIcon,
    FacebookMessengerShareButton,
    FacebookShareButton,
    FacebookShareCount,
    GabIcon,
    GabShareButton,
    HatenaIcon,
    HatenaShareButton,
    HatenaShareCount,
    InstapaperIcon,
    InstapaperShareButton,
    LineIcon,
    LineShareButton,
    LinkedinIcon,
    LinkedinShareButton,
    LivejournalIcon,
    LivejournalShareButton,
    MailruIcon,
    MailruShareButton,
    OKIcon,
    OKShareButton,
    OKShareCount,
    PinterestIcon,
    PinterestShareButton,
    PinterestShareCount,
    PocketIcon,
    PocketShareButton,
    RedditIcon,
    RedditShareButton,
    RedditShareCount,
    TelegramIcon,
    TelegramShareButton,
    TumblrIcon,
    TumblrShareButton,
    TumblrShareCount,
    TwitterShareButton,
    ViberIcon,
    ViberShareButton,
    VKIcon,
    VKShareButton,
    VKShareCount,
    WeiboIcon,
    WeiboShareButton,
    WhatsappIcon,
    WhatsappShareButton,
    WorkplaceIcon,
    WorkplaceShareButton,
    XIcon,
} from "react-share";

import exampleImage from "./react.svg";

import "./Share.css";
import { Category } from "@mui/icons-material";

export function Share({ id, slug, title, categorySlug }) {

    const shareUrl = `${window.location.href}`;

    return (
        <div className="Demo__container">
            <div className="Demo__some-network">
                <FacebookShareButton
                    url={shareUrl}
                    className="Demo__some-network__share-button"
                >
                    <FacebookIcon size={28} round />
                    Facebook
                </FacebookShareButton>

                <div>
                    <FacebookShareCount
                        url={shareUrl}
                        className="Demo__some-network__share-count"
                    >
                        {(count) => count}
                    </FacebookShareCount>
                </div>
            </div>

            <div className="Demo__some-network">
                <TwitterShareButton
                    url={shareUrl}
                    title={title}
                    className="Demo__some-network__share-button"
                >
                    <XIcon size={28} round />
                    Twitter
                </TwitterShareButton>
            </div>

            <div className="Demo__some-network">
                <TelegramShareButton
                    url={shareUrl}
                    title={title}
                    className="Demo__some-network__share-button"
                >
                    <TelegramIcon size={28} round />
                    Telegram
                </TelegramShareButton>
            </div>

            <div className="Demo__some-network">
                <WhatsappShareButton
                    url={shareUrl}
                    title={title}
                    separator=":: "
                    className="Demo__some-network__share-button"
                >
                    <WhatsappIcon size={28} round />
                    Whatsapp
                </WhatsappShareButton>
            </div>

            <div className="Demo__some-network">
                <LinkedinShareButton
                    url={shareUrl}
                    className="Demo__some-network__share-button"
                >
                    <LinkedinIcon size={28} round />
                    Linkedin
                </LinkedinShareButton>
            </div>

            <div className="Demo__some-network">
                <PinterestShareButton
                    url={String(window.location)}
                    media={`${String(window.location)}/${exampleImage}`}
                    className="Demo__some-network__share-button"
                >
                    <PinterestIcon size={28} round />
                    Pinterest
                </PinterestShareButton>
            </div>

            {/* <div className="Demo__some-network">
                <EmailShareButton
                    url={shareUrl}
                    subject={title}
                    body="body"
                    className="Demo__some-network__share-button"
                >
                    <EmailIcon size={28} round />
                    Email
                </EmailShareButton>
            </div> */}
        </div>
    );
}
