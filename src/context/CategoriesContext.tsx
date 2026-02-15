"use client";

import { ClientCategoryService } from "@/common/services/client.product.category.service";
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

// Biến toàn cục để lưu trữ dữ liệu qua các lần render
let cachedCategories: CategoryItem[] = [];
let isFetching = false;
let hasError: string | null = null;

interface CategoryChild {
    _id: string;
    name: string;
    slug: string;
    hasChildren?: boolean;
    children?: CategoryChild[];
}

interface CategoryItem {
    _id: string;
    name: string;
    slug: string;
    hasChildren?: boolean;
    children?: CategoryChild[];
}

interface CategoriesContextType {
    categories: CategoryItem[];
    loading: boolean;
    error: string | null;
    refetch: () => Promise<void>; // Thêm function refetch
}

const CategoriesContext = createContext<CategoriesContextType>({
    categories: [],
    loading: true,
    error: null,
    refetch: async () => { }
});

export function useCategories() {
    return useContext(CategoriesContext);
}

export function CategoriesProvider({ children }: { children: ReactNode }) {
    const [categories, setCategories] = useState<CategoryItem[]>(cachedCategories);
    const [loading, setLoading] = useState(cachedCategories.length === 0);
    const [error, setError] = useState<string | null>(hasError);

    const fetchCategories = async () => {
        // Nếu đã có dữ liệu hoặc đang tải, không tải lại
        if (isFetching) return;

        try {
            isFetching = true;
            setLoading(true);

            const data = await ClientCategoryService.getAllCategories();

            // Chuyển đổi dữ liệu từ API sang định dạng cần thiết
            const formattedCategories = formatCategories(data);

            // Cập nhật cả biến toàn cục và state
            cachedCategories = formattedCategories;
            setCategories(formattedCategories);

            hasError = null;
            setError(null);
        } catch (err) {
            console.error("Lỗi khi lấy danh mục:", err);
            hasError = "Không thể tải danh mục sản phẩm. Vui lòng thử lại sau.";
            setError(hasError);
        } finally {
            isFetching = false;
            setLoading(false);
        }
    };

    useEffect(() => {
        // Chỉ tải dữ liệu nếu chưa có trong cache
        if (cachedCategories.length === 0 && !isFetching) {
            fetchCategories();
        }
    }, []);

    // API client trả dữ liệu dạng cây (hoặc mảng phẳng). Nếu là mảng phẳng, sẽ giữ nguyên.
    const formatCategories = (data: any): CategoryItem[] => {
        if (Array.isArray(data)) {
            // Nếu phần tử đã có children thì coi như là cây
            if (data.some((x) => x && Array.isArray(x.children))) {
                return data as CategoryItem[];
            }
            // Nếu là mảng phẳng thì map thành item không children
            return (data as any[]).map((x) => ({
                _id: x._id,
                name: x.name,
                slug: x.slug,
                hasChildren: false,
            }));
        }
        return [];
    };

    return (
        <CategoriesContext.Provider value={{
            categories,
            loading,
            error,
            refetch: fetchCategories // Cung cấp function refetch
        }}>
            {children}
        </CategoriesContext.Provider>
    );
}
