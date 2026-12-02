import CustomButton from "@/components/UI/CustomButton";
import ResultLayout from "@/components/UI/ResultLayout";




export default function NotFound() {
    return (
        <ResultLayout
            image="/not-found-image.png"
            imageClassName="w-65 md:w-140"
            title="Sorry, we couldn't find that page."
        >
            <p className="mt-3 font-manrope text-[15px] md:text-lg leading-[1.5] text-black opacity-80">
                The link may be broken, or the page may have moved. Let's get you back to the story.</p>

            <CustomButton href="/" className="w-full! md:w-fit! mt-5 md:mt-6">
                Back to Tech Girls Squad
            </CustomButton>
        </ResultLayout>
    );
}
