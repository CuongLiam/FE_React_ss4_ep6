// Định nghĩa kiểu dữ liệu Product
type Product = {
  id: string;
  name: string;
  price: number;
  category: {
    id: string;
    name: string;
  };
  discount?: number; // tùy chọn
};

// Khởi tạo danh sách sản phẩm mẫu
const listProduct: Product[] = [
  {
    id: "P001",
    name: "Áo sơ mi",
    price: 300000,
    category: {
      id: "C001",
      name: "Thời trang nam",
    },
    discount: 20, // giảm 20%
  },
  {
    id: "P002",
    name: "Quần jeans",
    price: 500000,
    category: {
      id: "C001",
      name: "Thời trang nam",
    },
  },
  {
    id: "P003",
    name: "Váy hoa",
    price: 450000,
    category: {
      id: "C002",
      name: "Thời trang nữ",
    },
    discount: 10,
  },
];

// Hàm tính giá cuối cùng sau khi giảm
function getFinalPrice(product: Product): number {
  if (product.discount) {
    return product.price * (1 - product.discount / 100);
  }
  return product.price;
}

// Hàm in thông tin sản phẩm
function printProductInfo(product: Product): void {
  console.log(`Tên: ${product.name}`);
  console.log(`Giá gốc: ${product.price.toLocaleString()} VND`);

  const finalPrice = getFinalPrice(product);
  if (product.discount) {
    console.log(`Giá sau giảm: ${finalPrice.toLocaleString()} VND`);
  }

  console.log(`Danh mục: ${product.category.name}`);
  console.log("--------------------------------");
}

// --- Test in toàn bộ danh sách ---
listProduct.forEach(printProductInfo);
