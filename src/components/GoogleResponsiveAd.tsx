// Google Adsenseのレスポンシブ広告枠を表示するPreactコンポーネント。
import { useEffect } from "preact/hooks";

declare global {
    interface Window {
        adsbygoogle?: Record<string, unknown>[];
    }
}

const DisplayAd = () => {
    useEffect(() => {
        window.adsbygoogle = window.adsbygoogle || [];
        window.adsbygoogle.push({});
    }, []);

    return (
        <ins
            className="adsbygoogle"
            style={{ display: "block" }}
            data-ad-client="ca-pub-9621814408753320"
            data-ad-slot="8896961597"
            data-ad-format="auto"
            data-full-width-responsive="true"
        />
    );
};

export default DisplayAd;