import { create } from "zustand";

export interface Category {
  id: number;
  name: string;
  is_active: boolean;
  subRows?: Product[];
}

export interface Product {
  id: number;
  name: string;
  description: string | null;
  price: number;
  category: number;
  image: string | null;
  image_url: string | null;
  display_image: string | null;
  is_available: boolean;
}

interface ProductFormStore {
  // category state
  categories: Category[];
  selectedCategoryById: number | null;
  categoryName: string;
  isActiveCategory: boolean;

  //   category state action
  setCategories: (categories: Category[]) => void;
  setSelectedCategoryById: (id: number | null) => void;
  setCategoryName: (name: string) => void;
  setIsActiveCategory: (isActive: boolean) => void;

  // product state
  products: Product[];
  productName: string;
  description: string;
  price: number;
  // image file and priview (if insert with upload image)
  imageFile: File | null;
  imagePreview: string | null;
  // image url (if insert with url)
  imageUrl: string;
  isAvailableProduct: boolean;
  isLoading: boolean;

  // subrows state handle
  productsByCategory: Record<number, Product[]>;
  loadingCategoriesById: Record<number, boolean>;
  fetchProductsByCategory: (categoryId: number) => Promise<void>;

  // edit by id
  editProduct: number | null;
  editCategory: number | null;

  // delete by id
  deleteProduct: Product | null;
  deleteCategory: Category | null;

  //   product state action
  setProducts: (products: Product[]) => void;
  setProductName: (productName: string) => void;
  setDescription: (description: string) => void;
  setPrice: (price: number) => void;
  setImageFile: (file: File | null) => void;
  setImageUrl: (url: string) => void;
  setIsAvailableProduct: (isAvailableProduct: boolean) => void;
  setIsLoading: (isLoading: boolean) => void;

  setEditProduct: (product: Product) => void;
  setEditCategory: (category: Category) => void;

  setDeleteProduct: (product: Product) => void;
  setDeleteCategory: (category: Category) => void;

  //   helper action
  resetForm: () => void;

  // fetch function
  fetchCategory: () => Promise<void>;
  fetchProducts: () => Promise<void>;

  createCategory: () => Promise<boolean>;
  submitCreateProductForm: () => Promise<boolean>;

  submitEditProduct: () => Promise<boolean>;
  submitEditCategory: () => Promise<boolean>;

  submitDeleteProduct: () => Promise<boolean>;
  submitDeleteCategory: () => Promise<boolean>;
}

export const useProductFormStore = create<ProductFormStore>((set, get) => ({
  // initial value
  // category value
  categories: [],
  selectedCategoryById: null,
  categoryName: "",
  isActiveCategory: true,

  // product value
  products: [],
  productName: "",
  description: "",
  price: 0,
  imageFile: null,
  imagePreview: null,
  imageUrl: "",
  isAvailableProduct: true,
  isLoading: false,

  editProduct: null,
  editCategory: null,

  deleteProduct: null,
  deleteCategory: null,

  productsByCategory: {},
  loadingCategoriesById: {},
  fetchProductsByCategory: async (categoryId: number) => {
    set((state) => ({
      loadingCategoriesById: {
        ...state.loadingCategoriesById,
        [categoryId]: true,
      },
    }));

    try {
      const res = await fetch(`/api/product?category=${categoryId}`);

      if (res.ok) {
        const data: Product[] = await res.json();

        set((state) => ({
          productsByCategory: {
            ...state.productsByCategory,
            [categoryId]: data,
          },
        }));
      }
    } catch (error) {
      console.error(
        `Failed to fetch products for category ${categoryId}:`,
        error,
      );
    } finally {
      set((state) => ({
        loadingCategoriesById: {
          ...state.loadingCategoriesById,
          [categoryId]: false,
        },
      }));
    }
  },

  // category action
  setCategories: (categories) => set({ categories }),
  setSelectedCategoryById: (selectedCategoryById) =>
    set({ selectedCategoryById }),
  setCategoryName: (categoryName) => set({ categoryName }),
  setIsActiveCategory: (isActiveCategory) => set({ isActiveCategory }),

  // product
  setProducts: (products) => set({ products }),
  setProductName: (productName) => set({ productName }),
  setDescription: (description) => set({ description }),
  setPrice: (price) => set({ price }),
  setImageFile: (file) => {
    const currentPreview = get().imagePreview;
    if (currentPreview && currentPreview.startsWith("blob:")) {
      URL.revokeObjectURL(currentPreview);
    }
    set({
      imageFile: file,
      imagePreview: file ? URL.createObjectURL(file) : null,
    });
  },
  setImageUrl: (imageUrl) => set({ imageUrl }),
  setIsAvailableProduct: (isAvailableProduct) => set({ isAvailableProduct }),
  setIsLoading: (isLoading) => set({ isLoading }),

  setEditProduct: (product) => {
    const currentPreview = get().imagePreview;
    if (currentPreview && currentPreview.startsWith("blob:")) {
      URL.revokeObjectURL(currentPreview);
    }
    set({
      editProduct: product.id,
      productName: product.name,
      description: product.description || "",
      price: product.price,
      selectedCategoryById: product.category,
      isAvailableProduct: product.is_available,
      imageUrl: product.image_url || "",
      imageFile: null,
      imagePreview: product.display_image || product.image_url || null,
    });
  },
  setEditCategory: (category) => {
    set({
      editCategory: category.id,
      categoryName: category.name,
      isActiveCategory: category.is_active,
    });
  },
  setDeleteProduct: (product) => {
    set({ deleteProduct: product });
  },
  setDeleteCategory(category) {
    set({ deleteCategory: category });
  },
  // reset the form after submiting success
  resetForm: () => {
    const currentPreview = get().imagePreview;
    if (currentPreview && currentPreview.startsWith("blob:")) {
      URL.revokeObjectURL(currentPreview);
    }
    set({
      editProduct: null,
      editCategory: null,
      deleteProduct: null,
      selectedCategoryById: null,
      categoryName: "",
      isActiveCategory: true,
      productName: "",
      description: "",
      price: 0,
      imageFile: null,
      imagePreview: null,
      imageUrl: "",
      isAvailableProduct: true,
    });
  },

  fetchCategory: async () => {
    try {
      const res = await fetch("/api/category");
      if (res.ok) {
        const data = await res.json();
        set({ categories: data });
      }
    } catch (err) {
      console.error("Failed to fetch categories", err);
    }
  },

  createCategory: async () => {
    const { categories, categoryName, isActiveCategory } = get();
    if (!categoryName.trim()) return false;

    try {
      const res = await fetch("/api/category", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: categoryName,
          is_active: isActiveCategory,
        }),
      });

      if (res.ok) {
        const newCategory = await res.json();
        set({
          categories: [...categories, newCategory],
          selectedCategoryById: newCategory.id,
          categoryName: "",
          isActiveCategory: true,
        });
        return true;
      }
    } catch (err) {
      console.error("Failled to create category", err);
    }
    return false;
  },

  fetchProducts: async () => {
    set({ isLoading: true });
    try {
      const res = await fetch("/api/product");
      if (res.ok) {
        const data: Product[] = await res.json();
        set({ products: data });
      } else {
        console.error("Failed to fecth products");
      }
    } catch (error) {
      console.error("Error while fecthing products", error);
    } finally {
      set({ isLoading: false });
    }
  },

  submitCreateProductForm: async () => {
    const {
      productName,
      description,
      price,
      imageFile,
      imageUrl,
      isAvailableProduct,
      resetForm,
      selectedCategoryById,
      fetchProducts,
    } = get();

    if (!selectedCategoryById) return false;
    set({ isLoading: true });

    const formData = new FormData();
    formData.append("name", productName);
    formData.append("description", description);
    formData.append("price", price.toString());
    formData.append("category", selectedCategoryById.toString());
    formData.append("is_available", isAvailableProduct.toString());

    if (imageFile) {
      formData.append("image", imageFile);
    } else if (imageUrl.trim() !== "") {
      let formattedUrl = imageUrl.trim();
      if (
        !formattedUrl.startsWith("http://") &&
        !formattedUrl.startsWith("https://")
      ) {
        formattedUrl = `https://${formattedUrl}`;
      }
      formData.append("image_url", formattedUrl);
    }

    try {
      const res = await fetch("/api/product", {
        method: "POST",
        body: formData,
      });

      if (res.ok) {
        resetForm();
        await fetchProducts();
        set({ isLoading: false });
        return true;
      }
    } catch (error) {
      console.error("Failed to create product menu", error);
    }
    set({ isLoading: false });
    return false;
  },
  submitEditProduct: async () => {
    const {
      editProduct,
      productName,
      description,
      price,
      selectedCategoryById,
      isAvailableProduct,
      imageUrl,
      imageFile,
      resetForm,
    } = get();

    if (!editProduct || !selectedCategoryById) return false;

    set({ isLoading: true });

    const formData = new FormData();
    // formdata append ('django_database_column_name','zustandStateName')
    formData.append("name", productName);
    formData.append("description", description);
    formData.append("price", String(price));
    formData.append("is_available", String(isAvailableProduct));
    formData.append("category", String(selectedCategoryById));

    if (imageFile) {
      formData.append("image", imageFile);
    } else if (imageUrl.trim() !== "") {
      let formatedUrl = imageUrl.trim();
      if (
        !formatedUrl.startsWith("http://") &&
        !formatedUrl.startsWith("https://")
      ) {
        formatedUrl = `https://${formatedUrl}`;
      }
      formData.append("image_url", formatedUrl);
    }

    try {
      const res = await fetch(`/api/product/${editProduct}`, {
        method: "PUT",
        body: formData,
      });

      if (res.ok) {
        resetForm();
        await get().fetchProducts();
        set({ isLoading: false });
        return true;
      }
    } catch (err) {
      console.error("Failed to update product:", err);
    }

    set({ isLoading: false });
    return false;
  },
  submitEditCategory: async () => {
    const {
      editCategory,
      categoryName,
      isActiveCategory,
      resetForm,
      setIsLoading,
    } = get();

    if (!editCategory) return false;

    setIsLoading(true);

    try {
      const res = await fetch(`/api/category/${editCategory}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: categoryName,
          is_active: isActiveCategory,
        }),
      });

      if (res.ok) {
        resetForm();
        await get().fetchCategory();
        return true;
      }
    } catch (err) {
      console.error("Failed to Update Category:", err);
    } finally {
      setIsLoading(false);
    }

    return false;
  },

  submitDeleteProduct: async () => {
    const { deleteProduct, setIsLoading, resetForm, fetchProducts } = get();

    if (!deleteProduct) return false;

    setIsLoading(true);

    try {
      const res = await fetch(`/api/product/${deleteProduct.id}`, {
        method: "DELETE",
      });
      if (res.ok) {
        await fetchProducts();
        resetForm();
        return true;
      }

      const errorData = await res.json();
      console.error("Delete failed:", errorData);
    } catch (error) {
      console.error("Failed to Delete Product:", error);
    } finally {
      setIsLoading(false);
    }
    return false;
  },
  submitDeleteCategory: async () => {
    const { deleteCategory, resetForm, setIsLoading, fetchCategory } = get();

    setIsLoading(true);
    try {
      const res = await fetch(`/api/category/${deleteCategory?.id}`, {
        method: "DELETE",
      });
      if (res.ok) {
        await fetchCategory();
        resetForm();
        return true;
      }
      const errorData = await res.json();
      console.error("Delete category failed: ", errorData);
    } catch (error) {
      console.error("Failed delete category: ", error);
    } finally {
      setIsLoading(false);
    }
    return false;
  },
}));
