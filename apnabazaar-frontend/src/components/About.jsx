import ProductCard from "./shared/ProductCard";
import appleImg from "../assets/sliders/Apple_Gala.jpg";
import cabbage from "../assets/sliders/cabbage.jpg";
import basmati from "../assets/sliders/Basmati.jpg";
import delivery from "../assets/sliders/delivery.jpg";


const products = [
    {
        image: appleImg,
        productName: "Organic Gala Apples (1kg)",
        description:
          "Sweet and crisp organic Gala apples, freshly harvested and perfect for healthy snacking, lunchboxes, or homemade apple pie.",
        specialPrice: 3.50,
        price: 4.20,
      },
      {
        image: cabbage,
        productName: "Farm-Fresh Green Cabbage",
        description:
          "Dense and crunchy green cabbage, rich in nutrients and ideal for refreshing coleslaws, stir-fries, or hearty soups.",
        specialPrice: 1.25,
        price: 1.75,
      },
      {
        image: basmati,
        productName: "Premium Basmati Rice (5kg)",
        description:
          "Long-grain aged Basmati rice known for its delicate aroma and fluffy texture, making it the perfect base for your favorite curries.",
        specialPrice: 12.00,
        price: 15.50,
      }
];


const About = () => {
    return (
        <div className="max-w-7xl mx-auto px-4 py-8">
            <h1 className="text-slate-800 text-4xl font-bold text-center mb-12">
                About Us
            </h1>
           <div className="flex flex-col lg:flex-row justify-between items-center mb-12">
                <div className="w-full md:w-1/2 text-center md:text-left">
                    <p className="text-lg mb-4">
                        Welcome to our e-commerce store! We are dedicated to providing the
                        best products and services to our customers. Our mission is to offer
                        a seamless shopping experience while ensuring the highest quality of
                        our offerings.
                    </p>
                </div>

                <div className="w-full md:w-1/2 mb-6 md:mb-0">
                    <img
                        src={delivery}
                        alt="About Us"
                        className="w-full h-auto rounded-lg shadow-lg transform transition-transform duration-300 hover:scale-105"></img>
                </div>
           </div>


           <div className="py-7 space-y-8">
            <h1 className="text-slate-800 text-4xl font-bold text-center">
                Our Products
            </h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
               {products.map((product, index) => (
                <ProductCard 
                    key={index}
                    image={product.image}
                    productName={product.productName}
                    description={product.description}
                    specialPrice={product.specialPrice}
                    price={product.price}
                    about
                />
               ))
               }
                

            </div>
           </div>
        </div>
    );
}

export default About;