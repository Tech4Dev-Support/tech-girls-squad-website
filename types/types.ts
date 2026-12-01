import { ComponentType, SVGProps } from "react";



export interface Stories_interface {
    title: string,
    description: string,
    shortDescription: string,
    image: string,
    volume: number,
    status: string,
    bg_color: string,
    mobile_image: string
}



export interface Ways_To_Help_interface {
    heading: string,
    content: string,
    buttonText: string,
    spotColor: string
}



export interface Bring_it_to_life_data_interface {
    image: string,
    heading: string,
    paragraph: string,
    link_text: string,
    path: string,
    action?: "partner";
    image_fit?: "contain" | "cover";
}

export interface Impact_Stat_interface {
    id: string;
    value: number;
    suffix: string;
    label: string;
    bgColor: string;
    icon: string;
}


type SocialIcon = ComponentType<SVGProps<SVGSVGElement>>;

export interface FooterSocialLink {
    url: string;
    icon: SocialIcon;
    name: string;
};


export interface Gallery_Image_Type {
    image_url: string,
    id: string,
    category: "Advocacy Visits" | "Book Launch"
}
