import axios from "axios";

const API_URL = process.env.REACT_APP_API_URL || "http://localhost:4000/api";

type Product = {
  _id?: string;
  id?: string;
  title: string;
  description: string;
  price: number;
  category: string;
  images: string[];
  stock: number;
  creationAt: string;
  updatedAt?: string;
  status?: string;
  sku?: string;
};

type GetProductsPaginatedParams = {
  offset?: number;
  limit?: number;
  search?: string;
  dateFrom?: string;
  dateTo?: string;
  token?: string;
};

type GetProductsPaginatedResponse = {
  total: number;
  products: Product[];
};

export const getProductsPaginated = async ({
  offset = 0,
  limit = 5,
  search = "",
  dateFrom = "",
  dateTo = "",
  token = "",
}: GetProductsPaginatedParams): Promise<GetProductsPaginatedResponse> => {
  const params: Record<string, string | number> = { offset, limit };

  if (search) params.search = search;
  if (dateFrom) params.startDate = dateFrom;
  if (dateTo) params.endDate = dateTo;

  const response = await axios.get<GetProductsPaginatedResponse>(
    `${API_URL}/productos`,
    {
      params,
      headers: { Authorization: `Bearer ${token}` },
    },
  );

  return response.data;
};

export const getProducts = async (token = "") => {
  const limit = 100;
  let offset = 0;
  let total = 0;
  const products: Product[] = [];

  do {
    const data = await getProductsPaginated({ offset, limit, token });
    const batch = data.products || [];

    products.push(...batch);
    total = data.total || batch.length;
    offset += limit;

    if (batch.length === 0) {
      break;
    }
  } while (offset < total);

  return { total: products.length, products };

  
};

type CreateProductPayload = {
  title: string;
  description: string;
  price: number;
  category: string;
  stock: number;
  images?: string[];
  sku?: string;
};

export const createProduct = async (
  payload: CreateProductPayload,
  token = "",
): Promise<Product> => {
  const response = await axios.post<Product>(`${API_URL}/productos`, payload, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.data;
};

type UpdateProductPayload = {
  title?: string;
  description?: string;
  category?: string;
  price?: number;
  stock?: number;
  images?: string[];
  sku?: string;
};

export const updateProduct = async (
  productId: string,
  payload: UpdateProductPayload,
  token = "",
): Promise<Product> => {
  const response = await axios.put<Product>(
    `${API_URL}/productos/${productId}`,
    payload,
    {
      headers: { Authorization: `Bearer ${token}` },
    },
  );
  return response.data;
};

export const deleteProduct = async (productId: string, token = "") => {
  const response = await axios.delete(`${API_URL}/productos/${productId}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.data;
};