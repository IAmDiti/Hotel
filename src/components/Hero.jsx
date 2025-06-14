import { motion } from 'framer-motion';
import heroImage from '../Images/Hotel.jpg'

export default function Hero({ lang }) {
  return (<section
  className="h-screen bg-cover bg-center relative"
  style={{ backgroundImage: `url(${heroImage})` }}
>
      <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center text-white"
        >
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            {lang === 'en' ? 'Welcome to Hotel Kicevo' : lang === 'al' ? 'Mirësevini në Hotel Kicevo' : 'Добредојдовте во Хотел Кичево'}
          </h1>
          <p className="text-lg md:text-xl">
            {lang === 'en' ? 'Experience comfort and luxury.' : lang === 'al' ? 'Përjetoni rehati dhe lukso.' : 'Доживејте удобност и луксуз.'}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
