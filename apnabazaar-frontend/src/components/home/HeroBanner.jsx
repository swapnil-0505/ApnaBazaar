// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/scrollbar';
import 'swiper/css/effect-fade';
import 'swiper/css/autoplay';

// Import Swiper styles
import 'swiper/css';
import { Autoplay, Pagination, EffectFade, Navigation } from 'swiper/modules';

import { bannerLists } from '../../utils';
import { Link } from 'react-router-dom';

const colors = ["bg-banner-color1", "bg-banner-color2", "bg-banner-color3"];

const HeroBanner = () => {
    return (
        <div className='py-2 rounded-md'>
            <Swiper
                grabCursor = {true}
                autoplay = {{
                    delay:4000,
                    disableOnInteraction: false,
                }}
                navigation
                modules={[Pagination, EffectFade, Navigation, Autoplay]}
                pagination={{clickable: true}}
                scrollbar={{ draggable: true}}
                slidesPerView={1}>

                    {bannerLists.map((item, i) => {
                        // center content for slides that need it (img1, img4)
                        const centerIds = [1, 4];
                        const imageName = typeof item.image === 'string' ? item.image.toLowerCase() : '';
                        const isCentered = centerIds.includes(item.id) || imageName.includes('img4');

                        return (
                        <SwiperSlide key={item.id}>
                            <div 
                                className='carousel-item rounded-md sm:h-[500px] h-96 bg-cover bg-center bg-no-repeat relative'
                                style={{backgroundImage: `url(${item.image})`}}>
                                <div className={`absolute inset-0 flex items-center h-full ${isCentered ? 'justify-center' : 'justify-end pr-4 sm:pr-8 lg:pr-12'}`}>
                                    <div className={`${isCentered ? 'p-6 sm:p-8 text-center max-w-2xl' : 'p-6 sm:p-8 text-right max-w-sm'}`}>
                                        <h3 className='text-2xl sm:text-3xl text-white font-bold drop-shadow-lg'>
                                            {item.title}
                                        </h3>
                                        <h1 className='text-3xl sm:text-5xl text-white font-bold mt-2 sm:mt-4 drop-shadow-lg'>
                                            {item.subtitle}
                                        </h1>
                                        <p className='text-sm sm:text-base text-white font-bold mt-3 sm:mt-4 drop-shadow-lg'>
                                            {item.description}
                                        </p>
                                        <Link 
                                            className='mt-4 sm:mt-6 inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 sm:py-3 px-6 sm:px-8 rounded-md transition duration-300'
                                            to="/products">
                                        Shop Now
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </SwiperSlide>
                        )
                    })}
            </Swiper>
        </div>
    );
}


export default HeroBanner;