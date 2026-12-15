import useEmblaCarousel from "embla-carousel-react";
import ComidaPromo from "../../../assets/img/comida-promocional.png";
import FeijoadaPromo from "../../../assets/img/feijoada-promocional.png";
import ComboPromo from "../../../assets/img/combo-promocional.png";
import { FaArrowAltCircleLeft } from "react-icons/fa";
import { FaArrowAltCircleRight } from "react-icons/fa";
import Autoplay from "embla-carousel-autoplay";
import { useEffect } from "react";

export function EmblaCarousel() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true }, [Autoplay()]);

  const banners = [
    {
      img: ComidaPromo,
      alt: "Promoção de Comida Nordestina Variada",
    },
    {
      img: FeijoadaPromo,
      alt: "Promoção de Feijoada",
    },
    {
      img: ComboPromo,
      alt: "Promoção de Combo Nordestino",
    },
  ];

  const goToPrev = () => emblaApi?.scrollPrev();
  const goToNext = () => emblaApi?.scrollNext();

  useEffect(() => {
    if (!emblaApi) return;
    emblaApi.plugins().autoplay?.play();
  }, [emblaApi]);

  return (
    <div className="embla mt-5">
      <div className="embla__viewport" ref={emblaRef}>
        <div className="embla__container">
          {banners.map((banner) => (
            <div className="embla__slide" key={banner.alt}>
              <img src={banner.img} alt={banner.alt} className="rounded-2xl" />
            </div>
          ))}
        </div>
      </div>

      <button className="embla__prev" onClick={goToPrev}>
        <FaArrowAltCircleLeft className="text-2xl md:text-3xl text-red m-2 cursor-pointer" />
      </button>
      <button className="embla__next" onClick={goToNext}>
        <FaArrowAltCircleRight className="text-2xl md:text-3xl text-red m-2 cursor-pointer" />
      </button>
    </div>
  );
}
