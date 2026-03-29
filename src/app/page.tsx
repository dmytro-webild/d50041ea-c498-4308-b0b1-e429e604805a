"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCTA from '@/components/sections/contact/ContactCTA';
import FeatureHoverPattern from '@/components/sections/feature/featureHoverPattern/FeatureHoverPattern';
import FooterSimple from '@/components/sections/footer/FooterSimple';
import HeroLogoBillboard from '@/components/sections/hero/HeroLogoBillboard';
import MediaAbout from '@/components/sections/about/MediaAbout';
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import ProductCardFour from '@/components/sections/product/ProductCardFour';
import TestimonialCardThirteen from '@/components/sections/testimonial/TestimonialCardThirteen';
import { Coffee, Sparkles, User, Utensils } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="text-stagger"
        defaultTextAnimation="entrance-slide"
        borderRadius="rounded"
        contentWidth="small"
        sizing="largeSmallSizeLargeTitles"
        background="circleGradient"
        cardStyle="subtle-shadow"
        primaryButtonStyle="gradient"
        secondaryButtonStyle="radial-glow"
        headingFontWeight="medium"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleFullscreen
      navItems={[
        {
          name: "Головна",
          id: "hero",
        },
        {
          name: "Про нас",
          id: "about",
        },
        {
          name: "Меню",
          id: "menu",
        },
        {
          name: "Відгуки",
          id: "testimonials",
        },
        {
          name: "Контакти",
          id: "contact",
        },
      ]}
      brandName="Nova Café"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroLogoBillboard
      background={{
        variant: "gradient-bars",
      }}
      logoText="Nova Café"
      description="Твій затишок у кожному моменті. Місце, де кожен ковток і кожна страва дарують естетичну насолоду та спокій."
      buttons={[
        {
          text: "Переглянути меню",
          href: "#menu",
        },
        {
          text: "Забронювати столик",
          href: "#contact",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/empty-wood-chair_1339-6716.jpg?_wi=1"
      imageAlt="Інтер'єр Nova Café"
      mediaAnimation="blur-reveal"
    />
  </div>

  <div id="about" data-section="about">
      <MediaAbout
      useInvertedBackground={false}
      title="Мистецтво затишку"
      description="Nova — це не просто кафе, це простір для ваших особливих моментів. Ми віримо, що найважливіші речі в житті — це приємні розмови, якісний сервіс та смак, який надихає. Наша мета — створити атмосферу, в яку хочеться повертатися знову і знову, щоб відпочити від буденності та насолодитися естетикою кожної подачі."
      imageSrc="http://img.b2bpic.net/free-photo/close-up-image-male-preparing-coffee-coffee-machine_613910-7420.jpg?_wi=1"
    />
  </div>

  <div id="menu" data-section="menu">
      <ProductCardFour
      animationType="slide-up"
      textboxLayout="split-description"
      gridVariant="one-large-right-three-stacked-left"
      useInvertedBackground={true}
      products={[
        {
          id: "p1",
          name: "Сніданки",
          price: "Від 120 грн",
          variant: "Авторські рецепти",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-breakfast_23-2147788568.jpg?_wi=1",
        },
        {
          id: "p2",
          name: "Десерти",
          price: "Від 85 грн",
          variant: "Власна кондитерська",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-cup-coffee-with-donut_23-2148468173.jpg?_wi=1",
        },
        {
          id: "p3",
          name: "Напої",
          price: "Від 45 грн",
          variant: "Класика та авторське",
          imageSrc: "http://img.b2bpic.net/free-photo/aerial-view-fresh-coffee-cup_53876-95367.jpg?_wi=1",
        },
      ]}
      title="Наше меню"
      description="Відкрийте для себе вишукані сніданки, авторські десерти та найкращі напої в місті."
    />
  </div>

  <div id="experience" data-section="experience">
      <FeatureHoverPattern
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          icon: Coffee,
          title: "Затишна атмосфера",
          description: "Місце для душевних зустрічей та спокійних моментів.",
        },
        {
          icon: Utensils,
          title: "Смачна кухня",
          description: "Виключно свіжі інгредієнти та авторські поєднання смаків.",
        },
        {
          icon: Sparkles,
          title: "Естетична подача",
          description: "Ваша страва виглядатиме так само добре, як і смакуватиме.",
        },
        {
          icon: User,
          title: "Турботливий сервіс",
          description: "Ми знаємо, як зробити ваш відпочинок бездоганним.",
        },
      ]}
      title="Чому саме Nova?"
      description="Ми дбаємо про кожну деталь, щоб ваш час у нас був справді особливим."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardThirteen
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      testimonials={[
        {
          id: "t1",
          name: "Анна",
          handle: "Busk",
          testimonial: "Дуже затишне кафе… обслуговування на вищому рівні. Ідеальне місце для зустрічей.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/empty-wood-chair_1339-6716.jpg?_wi=2",
          imageAlt: "cozy cafe interior warm lighting",
        },
        {
          id: "t2",
          name: "Дмитро",
          handle: "Busk",
          testimonial: "Інстаграмний дизайн і подача страв! Все виглядає так красиво, що не хочеться їсти.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-image-male-preparing-coffee-coffee-machine_613910-7420.jpg?_wi=2",
          imageAlt: "barista preparing coffee cafe mood",
        },
        {
          id: "t3",
          name: "Олена",
          handle: "Busk",
          testimonial: "Смачно і затишно. Буду повертатися сюди ще багато разів.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-breakfast_23-2147788568.jpg?_wi=2",
          imageAlt: "gourmet breakfast plating aesthetic",
        },
        {
          id: "t4",
          name: "Марина",
          handle: "Busk",
          testimonial: "Найкраща кава у Буську, дуже приємний персонал і музика.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-cup-coffee-with-donut_23-2148468173.jpg?_wi=2",
          imageAlt: "premium dessert plating on plate",
        },
        {
          id: "t5",
          name: "Максим",
          handle: "Busk",
          testimonial: "Приємне місце, де можна посидіти з ноутбуком або просто насолодитися кавою.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/aerial-view-fresh-coffee-cup_53876-95367.jpg?_wi=2",
          imageAlt: "fresh coffee drink aesthetic serving",
        },
      ]}
      showRating={true}
      title="Відгуки гостей"
      description="Те, що кажуть про нас ті, хто вже встиг стати нашим другом."
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCTA
      useInvertedBackground={false}
      background={{
        variant: "plain",
      }}
      tag="Завітайте до нас"
      title="Nova Café – Ваше місце для відпочинку"
      description="Площа Звитяги, 12, Буськ. Відчинено щодня до 22:00. Приходьте за порцією затишку!"
      buttons={[
        {
          text: "Забронювати столик",
          href: "tel:+380000000000",
        },
        {
          text: "Instagram",
          href: "https://instagram.com",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterSimple
      columns={[
        {
          title: "Адреса",
          items: [
            {
              label: "площа Звитяги, 12, Буськ",
              href: "#",
            },
          ],
        },
        {
          title: "Навігація",
          items: [
            {
              label: "Головна",
              href: "#hero",
            },
            {
              label: "Меню",
              href: "#menu",
            },
            {
              label: "Контакти",
              href: "#contact",
            },
          ],
        },
        {
          title: "Соціальні мережі",
          items: [
            {
              label: "Instagram",
              href: "https://instagram.com",
            },
          ],
        },
      ]}
      bottomLeftText="© 2024 Nova Café"
      bottomRightText="Всі права захищено"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
