import { FaBoxOpen, FaHome, FaShoppingCart, FaStore, FaThList } from "react-icons/fa";
import { bannerImageOne, bannerImageThree, bannerImageTwo } from "./constant";

export const bannerLists = [
    {
        id: 1,
        image: bannerImageOne,
        title: "Fresh Harvest",
        subtitle: "Organic Vegetables",
        description: "Farm-to-table freshness delivered straight to your door",
    },
    {
      id: 2,
      image: bannerImageTwo,
      title: "Garden Fresh",
      subtitle: "Crispy Cabbage & Greens",
      description: "Crunchy, farm-fresh cabbage and seasonal greens for healthy meals",
  },
    {
        id: 3,
        image: bannerImageThree,
        title: "Morning Fuel",
        subtitle: "Breakfast & Dairy",
        description: "Start your day right with fresh milk and artisan bread",
    }
];


export const adminNavigation = [
  {
    name: "Dashboard", 
    href: "/admin", 
    icon: FaHome, 
    current: true 
  }, {
    name: "Orders", 
    href: "/admin/orders", 
    icon: FaShoppingCart
  }, {
    name: "Products", 
    href: "/admin/products", 
    icon: FaBoxOpen
  }, {
    name: "Categories", 
    href: "/admin/categories", 
    icon: FaThList
  }, {
    name: "Sellers", 
    href: "/admin/sellers", 
    icon: FaStore 
  }
];


export const sellerNavigation = [
  {
    name: "Orders", 
    href: "/admin/orders", 
    icon: FaShoppingCart,
    current: true 
  }, {
    name: "Products", 
    href: "/admin/products", 
    icon: FaBoxOpen
  }
];