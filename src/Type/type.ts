export type LData = {
    email: string;
    password: string;
}

export type SData = {
    name?: FormDataEntryValue;
    email: FormDataEntryValue;
    password: FormDataEntryValue;
}


export interface Facility {
  name: string;
  details: string;
}

export interface Service {
  _id: string;
  service_id: string;
  title: string;
  img: string;
  price: string;   
  description: string;
  facility: Facility[];
}



export type Params = {
  serviceId: string;
};
