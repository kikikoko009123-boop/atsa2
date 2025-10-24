import { collection, addDoc } from 'firebase/firestore';
import { db } from '../config/firebase';

const initialProducts = [
  {
    title: 'Double Sink Station',
    description: 'Professional stainless steel double sink station with storage shelf, perfect for commercial kitchens and food service operations. Built with high-grade 304 stainless steel, featuring deep basin design for efficient washing and sanitizing. The integrated storage shelf provides convenient space for cleaning supplies and utensils.',
    imageUrl: '/sink1 copy.png',
    slug: 'double-sink-station',
    createdAt: Date.now() - 10000
  },
  {
    title: 'Commercial Kitchen Hood',
    description: 'Heavy-duty stainless steel kitchen exhaust hood with ventilation system, designed for professional restaurant environments. Features powerful extraction capabilities to remove smoke, steam, and cooking odors. Built-in grease filters ensure clean air circulation and easy maintenance.',
    imageUrl: '/Gemini_Generated_Image_5gipdd5gipdd5gip.png',
    slug: 'commercial-kitchen-hood',
    createdAt: Date.now() - 9000
  },
  {
    title: 'Service Counter',
    description: 'Custom-built stainless steel service counter with storage compartments and shelving, ideal for cafes and restaurants. Designed for durability and functionality, featuring multiple storage options and a spacious work surface. Perfect for food prep, service, and display.',
    imageUrl: '/Gemini_Generated_Image_g4pezdg4pezdg4pe copy.jpg',
    slug: 'service-counter',
    createdAt: Date.now() - 8000
  },
  {
    title: 'Professional Gas Range',
    description: 'Four-burner commercial gas range with stainless steel construction and storage base, built for high-volume cooking. Features powerful BTU output for rapid heating and precise temperature control. Durable construction withstands demanding commercial kitchen environments.',
    imageUrl: '/Gemini_Generated_Image_jmj9n1jmj9n1jmj9 copy.png',
    slug: 'professional-gas-range',
    createdAt: Date.now() - 7000
  },
  {
    title: 'Exhaust Canopy',
    description: 'Industrial stainless steel exhaust canopy with grease filters and ventilation system for commercial kitchen safety. Engineered to meet health and safety standards, featuring efficient smoke and heat extraction. Easy-to-clean design with removable filter system.',
    imageUrl: '/Gemini_Generated_Image_ymi0i4ymi0i4ymi0.png',
    slug: 'exhaust-canopy',
    createdAt: Date.now() - 6000
  },
  {
    title: 'Brick Pizza Oven',
    description: 'Traditional brick pizza oven with stainless steel base cabinet and sliding doors, perfect for authentic wood-fired cooking. Retains heat efficiently for consistent baking results. The stainless steel base provides storage and complements any commercial kitchen aesthetic.',
    imageUrl: '/unnamed copy.png',
    slug: 'brick-pizza-oven',
    createdAt: Date.now() - 5000
  },
  {
    title: 'Metal Sculpture Monument',
    description: 'Elegant stainless steel sculptural monument featuring intricate bending and polished finish, showcasing artistic metalwork expertise. This piece demonstrates our capability in creating custom artistic installations and architectural features. Each curve and angle precisely crafted to achieve stunning visual impact.',
    imageUrl: '/Gemini_Generated_Image_5tsbvd5tsbvd5tsb copy.png',
    slug: 'metal-sculpture-monument',
    createdAt: Date.now() - 4000
  },
  {
    title: 'BBQ Grill Station',
    description: 'Custom BBQ grill station with brick base and stainless steel canopy, combining traditional grilling with modern design elements. Perfect for outdoor cooking operations, featuring robust construction and efficient heat management. The hood system effectively manages smoke while protecting the cooking area.',
    imageUrl: '/Gemini_Generated_Image_acy70qacy70qacy7.jpg',
    slug: 'bbq-grill-station',
    createdAt: Date.now() - 3000
  },
  {
    title: 'Spiral Staircase',
    description: 'Premium stainless steel spiral staircase with curved railings, demonstrating advanced bending and welding capabilities. Combines structural integrity with elegant design, suitable for both interior and exterior applications. Each component precisely fabricated and assembled for safety and aesthetics.',
    imageUrl: '/Gemini_Generated_Image_exjfxaexjfxaexjf copy.png',
    slug: 'spiral-staircase',
    createdAt: Date.now() - 2000
  },
  {
    title: 'Service Kiosk',
    description: 'Modern outdoor service kiosk with durable metal frame and protective panels, ideal for food service and retail applications. Weather-resistant construction ensures longevity in outdoor environments. Features customizable serving windows and storage compartments for efficient operations.',
    imageUrl: '/Gemini_Generated_Image_jfyylnjfyylnjfyy copy.png',
    slug: 'service-kiosk',
    createdAt: Date.now() - 1000
  }
];

export async function seedProducts() {
  const results = {
    success: [] as string[],
    failed: [] as string[],
    error: null as string | null
  };

  try {
    console.log('Starting to seed products...');

    for (const product of initialProducts) {
      try {
        console.log(`Adding product: ${product.title}`);
        const docRef = await addDoc(collection(db, 'products'), product);
        results.success.push(`${product.title} (ID: ${docRef.id})`);
        console.log(`✓ Added: ${product.title}`);
      } catch (error: any) {
        console.error(`✗ Failed: ${product.title}`, error);
        results.failed.push(`${product.title}: ${error.message || error.toString()}`);
      }
    }

    console.log('Seeding complete!');
    console.log(`Success: ${results.success.length}, Failed: ${results.failed.length}`);

  } catch (error: any) {
    console.error('Fatal error during seeding:', error);
    results.error = error.message || error.toString();
  }

  return results;
}
