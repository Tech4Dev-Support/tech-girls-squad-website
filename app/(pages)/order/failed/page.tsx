import CustomButton from "@/components/UI/CustomButton";
import ResultLayout from "@/components/UI/ResultLayout";
import Link from "next/link";




export default function Page() {
    return (
        <ResultLayout
            image="/payment-failed.png"
            imageClassName="w-65 md:w-140 -mb-9 md:mb-0"
            title="That payment didn't go through."
        >
            <p className="mt-3 font-manrope text-[15px] md:text-lg leading-[1.5] text-black opacity-80">
                No money has left your account. Please try again, or contact us at{" "}
                <Link
                    target="_blank"
                    rel="noopener noreferrer"
                    href={"mailto:techgirlssquad@tech4dev.com"}
                    className="text-primary">techgirlssquad@tech4dev.com</Link>{" "}
                if the problem continues.</p>

            <div className="w-full md:w-fit mt-5 md:mt-6 flex flex-col md:flex-row md:items-center gap-3 md:gap-4">
                <CustomButton href="/" className="w-full! md:w-fit!">
                    Try Again
                </CustomButton>

                <CustomButton
                    href="/"
                    className="w-full! md:w-fit! border-dark! text-dark!"
                    variant="outline">
                    Back to Tech Girls Squad
                </CustomButton>
            </div>
        </ResultLayout>
    );
}
