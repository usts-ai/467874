import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const GymyHome: React.FC = () => {
  const [selectedPod, setSelectedPod] = useState<number | null>(null);
  
  const pods = [
    { id: 1, name: 'Pod Cardio Pro', status: 'libre', time: '14h30 - 15h30', image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80' },
    { id: 2, name: 'Pod Force Elite', status: 'occupé', time: '15h00 - 16h00', image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80' },
    { id: 3, name: 'Pod Yoga Zen', status: 'libre', time: '16h00 - 17h00', image: 'https://images.unsplash.com/photo-1506629905537-0ce04b8d8a7a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80' },
    { id: 4, name: 'Pod HIIT Intense', status: 'libre', time: '17h30 - 18h30', image: 'https://images.unsplash.com/photo-1544427920-c49ccfb85579?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80' },
  ];

  const stats = [
    { label: 'Séances', value: '42', icon: '💪' },
    { label: 'Heures', value: '127', icon: '⏱️' },
    { label: 'Calories', value: '8.5k', icon: '🔥' },
    { label: 'Streak', value: '12j', icon: '⚡' },
  ];

  const quickActions = [
    { name: 'Réserver', icon: '📅', color: 'bg-yellow-400 text-black' },
    { name: 'Scanner QR', icon: '📱', color: 'bg-black text-yellow-400' },
    { name: 'Ma Carte', icon: '🏃‍♂️', color: 'bg-gradient-to-r from-yellow-400 to-yellow-500 text-black' },
    { name: 'Historique', icon: '📊', color: 'bg-gray-800 text-white' },
  ];

  return (
    <div className="min-h-screen bg-black text-white font-sans">
      {/* Header avec animation */}
      <motion.header 
        className="relative overflow-hidden"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-yellow-400 via-yellow-500 to-orange-500"></div>
        <div className="relative z-10 px-6 py-8">
          <div className="flex items-center justify-between mb-6">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
            >
              <h1 className="text-3xl font-bold text-black">Gymy</h1>
            </motion.div>
            <motion.div 
              className="w-12 h-12 bg-black rounded-full flex items-center justify-center"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="text-yellow-400 text-xl">👤</span>
            </motion.div>
          </div>
          
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
            className="text-black"
          >
            <h2 className="text-2xl font-bold mb-2">Bonjour Marie ! 👋</h2>
            <p className="text-lg opacity-80">Prête pour votre séance ?</p>
          </motion.div>
        </div>
        
        {/* Effet de vague animée */}
        <motion.div 
          className="absolute bottom-0 left-0 right-0 h-6 bg-black"
          style={{
            clipPath: "polygon(0 100%, 100% 100%, 100% 60%, 90% 80%, 80% 60%, 70% 80%, 60% 60%, 50% 80%, 40% 60%, 30% 80%, 20% 60%, 10% 80%, 0 60%)"
          }}
          animate={{ 
            clipPath: [
              "polygon(0 100%, 100% 100%, 100% 60%, 90% 80%, 80% 60%, 70% 80%, 60% 60%, 50% 80%, 40% 60%, 30% 80%, 20% 60%, 10% 80%, 0 60%)",
              "polygon(0 100%, 100% 100%, 100% 80%, 90% 60%, 80% 80%, 70% 60%, 60% 80%, 50% 60%, 40% 80%, 30% 60%, 20% 80%, 10% 60%, 0 80%)",
              "polygon(0 100%, 100% 100%, 100% 60%, 90% 80%, 80% 60%, 70% 80%, 60% 60%, 50% 80%, 40% 60%, 30% 80%, 20% 60%, 10% 80%, 0 60%)"
            ]
          }}
          transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
        />
      </motion.header>

      {/* Stats Dashboard avec animation */}
      <motion.section 
        className="px-6 py-6"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
      >
        <h3 className="text-xl font-semibold mb-4 text-yellow-400">Vos Performances</h3>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              className="bg-gray-900 rounded-xl p-4 text-center border border-gray-800"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.7 + index * 0.1 }}
              whileHover={{ scale: 1.05, borderColor: '#facc15' }}
            >
              <div className="text-2xl mb-2">{stat.icon}</div>
              <div className="text-2xl font-bold text-yellow-400">{stat.value}</div>
              <div className="text-sm text-gray-400">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Actions rapides */}
      <motion.section 
        className="px-6 py-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
      >
        <h3 className="text-xl font-semibold mb-4 text-yellow-400">Actions Rapides</h3>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {quickActions.map((action, index) => (
            <motion.button
              key={action.name}
              className={`${action.color} rounded-xl p-4 text-center font-semibold shadow-lg`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 + index * 0.1 }}
              whileHover={{ scale: 1.05, y: -5 }}
              whileTap={{ scale: 0.95 }}
            >
              <div className="text-2xl mb-2">{action.icon}</div>
              <div className="text-sm">{action.name}</div>
            </motion.button>
          ))}
        </div>
      </motion.section>

      {/* Pods disponibles */}
      <motion.section 
        className="px-6 py-6 pb-32"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        <h3 className="text-xl font-semibold mb-4 text-yellow-400">Pods Disponibles</h3>
        <div className="space-y-4">
          {pods.map((pod, index) => (
            <motion.div
              key={pod.id}
              className="bg-gray-900 rounded-xl overflow-hidden border border-gray-800"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.1 + index * 0.1 }}
              whileHover={{ borderColor: '#facc15', scale: 1.02 }}
              onClick={() => setSelectedPod(selectedPod === pod.id ? null : pod.id)}
            >
              <div className="flex items-center p-4">
                <motion.div 
                  className="w-20 h-20 rounded-lg overflow-hidden mr-4 flex-shrink-0"
                  whileHover={{ scale: 1.1 }}
                >
                  <img 
                    src={pod.image} 
                    alt={pod.name}
                    className="w-full h-full object-cover"
                  />
                </motion.div>
                <div className="flex-1">
                  <h4 className="font-semibold text-lg">{pod.name}</h4>
                  <p className="text-gray-400 text-sm">{pod.time}</p>
                  <span className={`inline-block px-2 py-1 text-xs rounded-full mt-2 ${
                    pod.status === 'libre' 
                      ? 'bg-green-600 text-white' 
                      : 'bg-red-600 text-white'
                  }`}>
                    {pod.status}
                  </span>
                </div>
                <motion.div
                  className="text-yellow-400"
                  animate={{ rotate: selectedPod === pod.id ? 180 : 0 }}
                >
                  ▼
                </motion.div>
              </div>
              
              <AnimatePresence>
                {selectedPod === pod.id && (
                  <motion.div
                    className="px-4 pb-4"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="border-t border-gray-800 pt-4">
                      <p className="text-gray-300 text-sm mb-4">
                        Pod équipé du matériel dernière génération pour une expérience optimale.
                      </p>
                      <div className="flex gap-2">
                        <motion.button
                          className="flex-1 bg-yellow-400 text-black py-2 px-4 rounded-lg font-semibold"
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          disabled={pod.status === 'occupé'}
                        >
                          {pod.status === 'libre' ? 'Réserver' : 'Indisponible'}
                        </motion.button>
                        <motion.button
                          className="px-4 py-2 border border-yellow-400 text-yellow-400 rounded-lg"
                          whileHover={{ scale: 1.02, backgroundColor: '#facc15', color: '#000' }}
                          whileTap={{ scale: 0.98 }}
                        >
                          Infos
                        </motion.button>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Navigation flottante avec padding pour mobile */}
      <motion.nav 
        className="fixed bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 bg-gray-900 rounded-2xl border border-gray-800 shadow-2xl z-50"
        initial={{ opacity: 0, y: 100 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2, type: "spring", stiffness: 200 }}
      >
        <div className="flex items-center justify-around py-3 sm:py-4">
          {[
            { icon: '🏠', label: 'Accueil', active: true },
            { icon: '📅', label: 'Planning', active: false },
            { icon: '📱', label: 'Scanner', active: false },
            { icon: '📊', label: 'Stats', active: false },
            { icon: '⚙️', label: 'Profil', active: false },
          ].map((item, index) => (
            <motion.button
              key={item.label}
              className={`flex flex-col items-center px-2 py-2 sm:px-3 rounded-xl ${
                item.active ? 'bg-yellow-400 text-black shadow-lg' : 'text-gray-400'
              }`}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.3 + index * 0.05 }}
            >
              <span className="text-base sm:text-lg">{item.icon}</span>
              <span className="text-xs mt-1 hidden sm:block">{item.label}</span>
            </motion.button>
          ))}
        </div>
      </motion.nav>

      {/* Effet de particules flottantes */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-yellow-400 rounded-full opacity-20"
            initial={{
              x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1000),
              y: typeof window !== 'undefined' ? window.innerHeight + 10 : 1000,
            }}
            animate={{
              y: -10,
              x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1000),
            }}
            transition={{
              duration: Math.random() * 10 + 15,
              repeat: Infinity,
              delay: Math.random() * 5,
              ease: "linear"
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default GymyHome;
