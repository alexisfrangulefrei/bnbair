export interface PropertyHost {
    name: string,
    picture: string,
};

export interface Property {
    id: string,
    title: string,
    cover: string,
    pictures: string[],
    description: string,
    host: PropertyHost,
    rating: string,
    location: string,
    equipments: string[],
    tags: string[],
};

export interface SingleProperty {
    data: Property,
};

export interface DataProperty {
    data: Property[],
};