export type ProductCategoryFilter =
  | "All Products"
  | "Turmeric Powder"
  | "Curcumin Powder"
  | "Raw Turmeric";

export interface ProductItem {
  id: string;
  code: string;
  name: string;
  category: Exclude<ProductCategoryFilter, "All Products">;
  shortDescription: string;
  detailedDescription: string;
  image: string;
  imageAlt: string;
  supportsCurcuminSpec: boolean;
  applications: string[];
  availableSpecs?: string[];
}

export const COMPANY_INFO = {
  name: "Valarmathi Spices and Seasonings",
  shortName: "VSS",
  tagline: "Connecting Indian sourcing with business requirements.",
  primaryPhone: "+91 99944 48869",
  primaryPhoneRaw: "+919994448869",
  secondaryPhone: "+91 99446 58869",
  landline: "04287-299959",
  additionalPhones: ["+91 99446 58869", "04287-299959"],
  email: "valarmathispices@gmail.com",
  website: "www.valarmathispices.com",
  addressLines: [
    "61-D, Valarmathi Thottam,",
    "Kattukottai, Oduvankurichi (West),",
    "Rasipuram Taluk,",
    "Namakkal, Tamil Nadu – 637406, India.",
  ],
  fullAddress:
    "61-D, Valarmathi Thottam, Kattukottai, Oduvankurichi (West), Rasipuram Taluk, Namakkal, Tamil Nadu – 637406, India",
};

export const PRODUCTS: ProductItem[] = [
  {
    id: "ipm-turmeric-powder",
    code: "01",
    name: "IPM Turmeric Powder",
    category: "Turmeric Powder",
    shortDescription:
      "Turmeric powder sourced and processed under IPM-related sourcing requirements, subject to applicable documentation and verification.",
    detailedDescription:
      "Prepared from polished turmeric sourced from farmers under Integrated Pest Management (IPM)-related sourcing requirements. Ground to buyer-specified turmeric powder curcumin levels for domestic food processors, spice brands, and India-based exporters, subject to agreed specifications and batch verification.",
    image: "/images/product-ipm-turmeric.jpg",
    imageAlt:
      "Fine golden-yellow IPM turmeric powder in a traditional Indian brass bowl on warm ivory handmade paper with polished turmeric fingers",
    supportsCurcuminSpec: true,
    applications: [
      "Spice & Masala Manufacturing",
      "Food Processing & Seasoning Blends",
      "Private Label Spice Brands",
      "India-Based Exporter Procurement",
    ],
    availableSpecs: [
      "1.5% Curcumin",
      "2.0% Curcumin",
      "2.5% Curcumin",
      "3.0% Curcumin",
      "3.5% Curcumin",
    ],
  },
  {
    id: "conventional-turmeric-powder",
    code: "02",
    name: "Conventional Turmeric Powder",
    category: "Turmeric Powder",
    shortDescription:
      "Conventional turmeric powder prepared for bulk business requirements and buyer-specific specifications.",
    detailedDescription:
      "Bulk conventional turmeric powder processed from farmer-sourced polished turmeric. Offered across multiple curcumin specification options to align with commercial masala blends, industrial food ingredients, and wholesale trade requirements across India.",
    image: "/images/product-conventional-turmeric.jpg",
    imageAlt:
      "Deep-gold conventional turmeric powder in a brass vessel on warm teak wood beside whole dried turmeric fingers",
    supportsCurcuminSpec: true,
    applications: [
      "Commercial Masala & Curry Powders",
      "Wholesale Spice Distribution",
      "Industrial Food Ingredient Supply",
      "Bulk Seasoning Formulations",
    ],
    availableSpecs: [
      "1.5% Curcumin",
      "2.0% Curcumin",
      "2.5% Curcumin",
      "3.0% Curcumin",
      "3.5% Curcumin",
    ],
  },
  {
    id: "curcumin-powder",
    code: "03",
    name: "Curcumin Powder",
    category: "Curcumin Powder",
    shortDescription:
      "A separate product category for business customers seeking curcumin powder for their ingredient and processing requirements.",
    detailedDescription:
      "Supplied as a distinct product category separate from conventional and IPM turmeric powder. Intended for specialized industrial ingredient buyers, processors, and commercial formulators requiring curcumin powder to agreed specifications.",
    image: "/images/product-curcumin-powder.jpg",
    imageAlt:
      "Concentrated bright orange-gold curcumin powder in a terracotta and brass dish on sand-beige handmade paper",
    supportsCurcuminSpec: false,
    applications: [
      "Specialized Ingredient Formulations",
      "Industrial Processing Requirements",
      "Commercial Natural Color & Extract Buyers",
    ],
  },
  {
    id: "polished-turmeric",
    code: "04",
    name: "Polished Turmeric",
    category: "Raw Turmeric",
    shortDescription:
      "Polished turmeric sourced for buyers and businesses requiring turmeric in its processed raw form.",
    detailedDescription:
      "Whole dried and polished turmeric fingers procured directly from farmers in key growing belts. Ideal for spice millers, wholesalers, and manufacturers who prefer grinding in-house or trading in whole polished rhizomes.",
    image: "/images/product-polished-turmeric.jpg",
    imageAlt:
      "Smooth golden-yellow polished whole dried turmeric fingers in a burlap sack and wooden tray",
    supportsCurcuminSpec: false,
    applications: [
      "In-House Spice Grinding & Milling",
      "Wholesale Commodity Trading",
      "Exporter Raw Material Sourcing",
    ],
  },
  {
    id: "mother-turmeric",
    code: "05",
    name: "Mother Turmeric",
    category: "Raw Turmeric",
    shortDescription:
      "Mother turmeric supplied for traditional spice processing and industrial ingredient requirements.",
    detailedDescription:
      "Whole dried mother turmeric bulbs (primary rhizomes) sourced for traditional spice processors, industrial grinders, and wholesale buyers seeking dense, aromatic raw turmeric material.",
    image: "/images/product-mother-turmeric.jpg",
    imageAlt:
      "Whole dried bulbous mother turmeric rhizomes in a woven natural cane basket on weathered wood",
    supportsCurcuminSpec: false,
    applications: [
      "Traditional Spice Processing",
      "Industrial Grinding Operations",
      "Bulk Ingredient Wholesale",
    ],
  },
  {
    id: "raw-turmeric",
    code: "06",
    name: "Raw Turmeric",
    category: "Raw Turmeric",
    shortDescription:
      "Raw turmeric supplied for further processing and other business requirements.",
    detailedDescription:
      "Unpolished raw turmeric rhizomes supplied in bulk to processors, traders, and industrial buyers for further curing, polishing, grinding, or specialized commercial processing.",
    image: "/images/product-raw-turmeric.jpg",
    imageAlt:
      "Freshly harvested raw turmeric rhizomes with one sliced open showing deep orange-gold interior on dark stone",
    supportsCurcuminSpec: false,
    applications: [
      "Further Curing & Polishing",
      "Primary Industrial Processing",
      "Bulk Agricultural Trade",
    ],
  },
  {
    id: "organic-turmeric-powder",
    code: "07",
    name: "Organic Turmeric Powder",
    category: "Turmeric Powder",
    shortDescription:
      "Turmeric powder ground from organic turmeric for bulk business requirements, subject to applicable certification and documentation.",
    detailedDescription:
      "Ground from organic turmeric for spice brands, food processors, and India-based exporters building organic product lines. Specifications, quantity, and applicable organic certification documents are agreed with each buyer before supply.",
    image: "/images/bulk-supply-banner.jpg",
    imageAlt:
      "Golden-orange turmeric powder spread across a dark surface beside fresh turmeric rhizomes",
    supportsCurcuminSpec: false,
    applications: [
      "Organic Spice & Masala Brands",
      "Organic Food Processing",
      "Private Label Organic Ranges",
      "India-Based Exporter Procurement",
    ],
  },
  {
    id: "organic-turmeric",
    code: "08",
    name: "Organic Turmeric",
    category: "Raw Turmeric",
    shortDescription:
      "Whole organic turmeric for processors, millers, and traders, subject to applicable certification and documentation.",
    detailedDescription:
      "Whole organic turmeric supplied in bulk to processors, spice millers, and wholesale buyers who grind or process in-house. Quantity, form, and applicable organic certification documents are agreed with each buyer before supply.",
    image: "/images/sourcing-farm.jpg",
    imageAlt:
      "Farmer holding freshly harvested turmeric rhizomes over a cane basket in a green turmeric field",
    supportsCurcuminSpec: false,
    applications: [
      "In-House Organic Grinding & Milling",
      "Organic Ingredient Wholesale",
      "Exporter Raw Material Sourcing",
    ],
  },
];

export const CURCUMIN_SPECIFICATIONS = [
  {
    percentage: "1.5%",
    label: "1.5% Curcumin",
    summary: "Standard specification for everyday masala & food blends.",
  },
  {
    percentage: "2.0%",
    label: "2.0% Curcumin",
    summary: "Balanced color & aroma for versatile food processing.",
  },
  {
    percentage: "2.5%",
    label: "2.5% Curcumin",
    summary: "Mid-high specification for golden-yellow spice brands.",
  },
  {
    percentage: "3.0%",
    label: "3.0% Curcumin",
    summary: "High-curcumin turmeric powder for premium seasoning lines.",
  },
  {
    percentage: "3.5%",
    label: "3.5% Curcumin",
    summary: "Elevated natural curcumin specification for specialized buyers.",
  },
];

export const HERITAGE_PROCESS_STEPS = [
  {
    num: "01",
    label: "SOURCE",
    title: "Procurement from Farmers",
    description: "Procurement of polished turmeric from farmers.",
    image: "/images/sourcing-farm.jpg",
  },
  {
    num: "02",
    label: "SELECT",
    title: "Requirement Selection",
    description:
      "Selection according to agreed product and sourcing requirements.",
    image: "/images/product-polished-turmeric.jpg",
  },
  {
    num: "03",
    label: "PROCESS",
    title: "Buyer-Specific Grinding",
    description: "Grinding and preparation based on buyer specifications.",
    image: "/images/processing-grinding.jpg",
  },
  {
    num: "04",
    label: "SUPPLY",
    title: "Domestic Bulk Supply",
    description: "Domestic bulk supply to business customers.",
    image: "/images/product-conventional-turmeric.jpg",
  },
];

export const PROCESSING_PAGE_STEPS = [
  {
    step: "STEP 01",
    title: "Farmer Sourcing",
    description: "Procurement of polished turmeric from farmers.",
    image: "/images/sourcing-farm.jpg",
  },
  {
    step: "STEP 02",
    title: "Raw Material Selection",
    description:
      "Selection according to the agreed product and sourcing requirements.",
    image: "/images/product-polished-turmeric.jpg",
  },
  {
    step: "STEP 03",
    title: "Grinding & Processing",
    description:
      "Processing turmeric into powder based on buyer requirements.",
    image: "/images/processing-grinding.jpg",
  },
  {
    step: "STEP 04",
    title: "Specification Alignment",
    description:
      "Agreement on curcumin percentage and other product specifications.",
    image: "/images/product-ipm-turmeric.jpg",
  },
  {
    step: "STEP 05",
    title: "Bulk Supply",
    description:
      "Supplying finished products to business customers within India.",
    image: "/images/product-conventional-turmeric.jpg",
  },
];

export const WHO_WE_SERVE = [
  {
    title: "Masala Manufacturers",
    description: "Consistent bulk turmeric powder for blended spices and masalas.",
  },
  {
    title: "Food Processing Companies",
    description: "Spec-aligned turmeric and seasoning ingredients for food lines.",
  },
  {
    title: "Wholesale Turmeric Traders",
    description: "Polished, mother, raw, and powdered turmeric for trade supply.",
  },
  {
    title: "Ingredient Distributors",
    description: "Reliable domestic B2B supply across multiple product grades.",
  },
  {
    title: "Private Label Spice Brands",
    description: "Tailored curcumin specifications for branded spice packaging.",
  },
  {
    title: "Industrial Ingredient Buyers",
    description: "Turmeric powder and separate curcumin powder for industrial use.",
  },
  {
    title: "Indian Exporters",
    description:
      "Domestic supply to India-based exporters who independently manage overseas shipments.",
  },
];

export const FAQ_ITEMS = [
  {
    question: "What turmeric products does VSS supply?",
    answer:
      "Valarmathi Spices and Seasonings (VSS) supplies IPM Turmeric Powder, Conventional Turmeric Powder, Curcumin Powder (as a separate product category), Polished Turmeric, Mother Turmeric, Raw Turmeric, Organic Turmeric Powder, and Organic Turmeric for B2B buyers.",
  },
  {
    question: "Do you offer both IPM and conventional turmeric powder?",
    answer:
      "Yes. We supply both IPM Turmeric Powder (sourced and processed under IPM-related sourcing requirements, subject to applicable documentation and verification) and Conventional Turmeric Powder prepared to buyer specifications.",
  },
  {
    question: "What curcumin specifications are available?",
    answer:
      "For turmeric powder, we offer 1.5%, 2.0%, 2.5%, 3.0%, and 3.5% curcumin specifications, subject to agreed buyer requirements and batch verification.",
  },
  {
    question: "Is curcumin powder different from turmeric powder?",
    answer:
      "Yes. Curcumin Powder is a separate product category for business customers seeking concentrated curcumin for specialized ingredient and processing requirements, distinct from our IPM and Conventional Turmeric Powder grades.",
  },
  {
    question: "Does VSS directly export products?",
    answer:
      "No. VSS supplies customers within India, including India-based exporters. Exporters independently manage their overseas sales and shipments after procuring from VSS.",
  },
  {
    question: "How can I enquire about product pricing?",
    answer:
      "You can submit your product selection, required curcumin specification, and approximate quantity through our enquiry form or connect directly via WhatsApp at +91 99944 48869 or email at valarmathispices@gmail.com.",
  },
];
