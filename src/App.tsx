/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronRight, Star } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from "recharts";

export default function App() {
  const [step, setStep] = useState(1);
  const [focusAreas, setFocusAreas] = useState<string[]>([]);
  const [dietaryRestrictions, setDietaryRestrictions] = useState<string[]>([]);
  const [likedFoods, setLikedFoods] = useState<string[]>([]);

  const [healthIssues, setHealthIssues] = useState<string[]>([]);
  const [habits, setHabits] = useState<string[]>([]);
  const [weightGainReasons, setWeightGainReasons] = useState<string[]>([]);
  const [motivation, setMotivation] = useState<string>("");
  const [height, setHeight] = useState<number>(170);
  const [heightUnit, setHeightUnit] = useState<"cm" | "pol">("cm");
  const [weight, setWeight] = useState<number>(70);
  const [weightUnit, setWeightUnit] = useState<"kg" | "lb">("kg");
  const [targetWeight, setTargetWeight] = useState<number>(60);
  const [age, setAge] = useState<string>("");
  const [upcomingEvent, setUpcomingEvent] = useState<string>("");
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [carouselIndex, setCarouselIndex] = useState(0);
  const [timeLeft, setTimeLeft] = useState(973); // 16:13 initially

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  useEffect(() => {
    if (step === 42 && timeLeft > 0) {
      const timer = setInterval(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [step, timeLeft]);

  const carouselImages = [
    "https://i.postimg.cc/yx2vTVvy/lg-ZPcra-sgna1-depoimento3-sj-1.png",
    "https://i.postimg.cc/HWNZm2db/lg-Wrp0q-sdp3.png"
  ];

  useEffect(() => {
    if (step === 40) {
      const progressInterval = setInterval(() => {
        setLoadingProgress(prev => {
          if (prev >= 100) {
            clearInterval(progressInterval);
            setTimeout(nextStep, 500);
            return 100;
          }
          return prev + 1;
        });
      }, 80); // Slightly slower to allow seeing both images

      const carouselInterval = setInterval(() => {
        setCarouselIndex(prev => (prev + 1) % carouselImages.length);
      }, 2500);

      return () => {
        clearInterval(progressInterval);
        clearInterval(carouselInterval);
      };
    }
  }, [step]);

  const nextStep = () => setStep(step + 1);
  const prevStep = () => setStep(Math.max(1, step - 1));

  const toggleFood = (food: string) => {
    setLikedFoods(prev => 
      prev.includes(food) ? prev.filter(f => f !== food) : [...prev, food]
    );
  };

  const foodCategories = [
    {
      title: "Vegetais",
      icon: "🥦",
      items: ["Tomate", "Pepino", "Cebola", "Pimentão", "Cenoura", "Alface", "Espinafre", "Cogumelos", "Abobrinha"]
    },
    {
      title: "Grãos e Pães",
      icon: "🍞",
      items: ["Arroz", "Espaguete", "Pão integral", "Cuscuz", "Aveia", "Quinoa"]
    },
    {
      title: "Carnes e ovos",
      icon: "🍖",
      items: ["Ovo", "Frango", "Presunto", "Peito de peru", "Carne de boi", "Carne de porco"]
    },
    {
      title: "Peixe",
      icon: "🐟",
      items: ["Salmão", "Atum", "Tilápia", "Camarão", "Truta"]
    },
    {
      title: "Lacticínio",
      icon: "🥛",
      items: ["Leite", "Muçarela", "Iogurte", "Queijo", "Tofu", "Requeijão", "Parmesão"]
    },
    {
      title: "Frutas",
      icon: "🍎",
      items: ["Abacate", "Maçã", "Pera", "Banana", "Manga", "Laranja", "Morango"]
    }
  ];

  const toggleFocusArea = (area: string) => {
    setFocusAreas(prev => 
      prev.includes(area) ? prev.filter(a => a !== area) : [...prev, area]
    );
  };

  return (
    <div className="min-h-screen bg-white font-sans text-slate-900 flex flex-col items-center">
      {/* Header */}
      <header className="w-full pt-6 flex flex-col items-center">
        <div className="flex items-center gap-1.5 mb-4">
          <span className="text-xl">🔥</span>
          <h1 className="font-extrabold text-[#444] tracking-wider text-[12px] uppercase">SECA JEJUM</h1>
        </div>
        
        {/* Progress Bar Container */}
        <div className="w-full max-w-[85%] px-4">
          <div className="h-[3.5px] w-full bg-[#f0f9f8] rounded-full relative">
            <motion.div 
              initial={{ width: "10%" }}
              animate={{ width: `${Math.max(10, (step / 40) * 100)}%` }}
              transition={{ duration: 0.8, ease: "easeInOut" }}
              className="h-full bg-[#1eb5a6] rounded-full relative"
            >
              <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[2px] h-[6px] bg-[#1eb5a6]" />
            </motion.div>
          </div>
        </div>
      </header>

      <main className="max-w-md w-full px-6 flex flex-col items-center">
        <AnimatePresence mode="wait">
          {step === 1 ? (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="w-full pt-10 pb-20 flex flex-col items-center text-center"
            >
              {/* Headline */}
              <div className="mb-6 px-1">
                <h2 className="text-[22px] sm:text-[24px] md:text-[26px] font-[900] leading-[1.15] text-[#111]">
                  Esse <span className="text-[#1eb5a6]">Método de Jejum Adaptado</span> está ajudando Homens e Mulheres a <span className="text-[#d92b1a]">eliminar até 10kg em 21 dias</span> sem passar fome
                </h2>
              </div>

              {/* Sub-headline */}
              <p className="text-[#111] font-bold text-[15px] sm:text-[16px] mb-10">
                Responda esse teste gratuito de apenas 2 minutos e aprenda 👇
              </p>

              {/* Transformation Image Container */}
              <div className="w-full max-w-[340px] mb-14 drop-shadow-2xl">
                <img 
                  src="https://i.postimg.cc/MGXFXvT5/lg-Mh-A8W-imagens-sd-e-qd-1080-x-1300-px.png" 
                  alt="Transformação Seca Jejum" 
                  className="w-full h-auto rounded-lg"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* CTA Button */}
              <motion.button
                whileHover={{ scale: 1.01, backgroundColor: "#17a395" }}
                whileTap={{ scale: 0.98 }}
                onClick={nextStep}
                className="w-full py-5 bg-[#1eb5a6] text-white font-[900] rounded-xl shadow-lg shadow-teal-100 uppercase text-[16px] tracking-tight flex items-center justify-center gap-2"
              >
                QUERO APRENDER TAMBÉM! 🎁
              </motion.button>
            </motion.div>
          ) : step === 2 ? (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="w-full pt-16 pb-20 flex flex-col items-center text-center"
            >
              <h2 className="text-[26px] font-[900] text-[#111] mb-10">
                Jejum Intermitente para:
              </h2>

              <div className="grid grid-cols-2 gap-4 w-full">
                {/* Option: Man */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={nextStep}
                  className="bg-white rounded-2xl overflow-hidden shadow-md border border-gray-100 flex flex-col text-left group"
                >
                  <div className="aspect-[4/5] w-full relative overflow-hidden bg-[#6a8b7d]">
                    <img 
                      src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=400" 
                      alt="Homem" 
                      className="w-full h-full object-cover mix-blend-multiply opacity-90"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="p-3 flex items-center justify-between">
                    <span className="text-[14px] font-bold text-gray-700">Homem</span>
                    <div className="bg-gray-100 rounded-full p-1 group-hover:bg-[#1eb5a6] group-hover:text-white transition-colors">
                      <ChevronRight className="w-3.5 h-3.5" />
                    </div>
                  </div>
                </motion.button>

                {/* Option: Woman */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={nextStep}
                  className="bg-white rounded-2xl overflow-hidden shadow-md border border-gray-100 flex flex-col text-left group"
                >
                  <div className="aspect-[4/5] w-full relative overflow-hidden bg-[#e5cfb3]">
                    <img 
                      src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=400" 
                      alt="Mulher" 
                      className="w-full h-full object-cover mix-blend-multiply opacity-90"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="p-3 flex items-center justify-between">
                    <span className="text-[14px] font-bold text-gray-700">Mulher</span>
                    <div className="bg-gray-100 rounded-full p-1 group-hover:bg-[#1eb5a6] group-hover:text-white transition-colors">
                      <ChevronRight className="w-3.5 h-3.5" />
                    </div>
                  </div>
                </motion.button>
              </div>
            </motion.div>
          ) : step === 3 ? (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="w-full pt-16 pb-20 flex flex-col items-center text-center"
            >
              <h2 className="text-[25px] font-[900] text-[#111] mb-10 leading-tight px-4">
                Ajuste o seu plano de acordo com a sua idade
              </h2>

              <div className="w-full space-y-4">
                {[
                  { range: "18 a 25 anos", img: "https://i.postimg.cc/xqDXNJnv/xs-8AZc6-7tqag-clipboard-image-1735857875.png" },
                  { range: "26 a 35 anos", img: "https://i.postimg.cc/QdqqssJQ/xs-zk-Y6r-e8smu-clipboard-image-1735857920.png" },
                  { range: "36 a 45 anos", img: "https://i.postimg.cc/1zCcnHTc/xs-CTq-TK-xkj9q-clipboard-image-1735857917.png" },
                  { range: "+46 anos", img: "https://i.postimg.cc/5Nd5Cj7M/xs-GSNFA-0pe8b-clipboard-image-1735857913.png" }
                ].map((item, idx) => (
                  <motion.button
                    key={idx}
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={nextStep}
                    className="w-full bg-white border border-gray-200 rounded-2xl p-2.5 flex items-center justify-between shadow-sm hover:border-[#1eb5a6] transition-colors"
                  >
                    <span className="text-[16px] font-bold text-gray-700 ml-4">{item.range}</span>
                    <div className="w-[85px] h-[65px] rounded-xl overflow-hidden bg-gray-100">
                      <img src={item.img} alt={item.range} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </div>
                  </motion.button>
                ))}
              </div>
            </motion.div>
          ) : step === 4 ? (
            <motion.div
              key="step4"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="w-full pt-12 pb-20 flex flex-col items-center text-center"
            >
              <div className="mb-10 text-center px-4">
                <h2 className="text-[30px] font-[950] text-[#111] leading-none mb-1">
                  +45 mil pessoas
                </h2>
                <p className="text-[17px] font-extrabold text-[#111]">
                  escolheram o <span className="text-[#1eb5a6]">Seca Jejum Turbo</span>
                </p>
              </div>

              {/* Community Graphic */}
              <div className="relative w-full aspect-square max-w-[340px] mb-14 flex items-center justify-center">
                {/* Concentric Dashed Circles */}
                <div className="absolute w-[180px] h-[180px] border border-dashed border-gray-200 rounded-full" />
                <div className="absolute w-[260px] h-[260px] border border-dashed border-gray-200 rounded-full" />
                <div className="absolute w-[330px] h-[330px] border border-dashed border-gray-200 rounded-full" />
                
                {/* Central Image (The "Anchor" of the community) */}
                <div className="z-10 w-[110px] h-[110px] rounded-full border-4 border-white shadow-2xl overflow-hidden">
                  <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=300" alt="Avatar Central" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>

                {/* Orbiting Avatars - Middle Circle (r=90px approx) */}
                {[
                  { r: 90, angle: 45, size: 50, img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200" },
                  { r: 90, angle: 160, size: 45, img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=200" },
                  { r: 90, angle: 260, size: 55, img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200" },
                  { r: 90, angle: 330, size: 48, img: "https://images.unsplash.com/photo-1554151228-14d9def656e4?auto=format&fit=crop&q=80&w=200" },
                ].map((av, i) => (
                  <div 
                    key={`mid-${i}`}
                    className="absolute rounded-full border-2 border-white shadow-lg overflow-hidden bg-white"
                    style={{
                      width: `${av.size}px`,
                      height: `${av.size}px`,
                      transform: `rotate(${av.angle}deg) translate(${av.r}px) rotate(-${av.angle}deg)`
                    }}
                  >
                    <img src={av.img} alt="User" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </div>
                ))}

                {/* Orbiting Avatars - Outer Circle (r=130px approx) */}
                {[
                  { r: 130, angle: 0, size: 60, img: "https://images.unsplash.com/photo-1520813792240-56fc4a3765a7?auto=format&fit=crop&q=80&w=200" },
                  { r: 130, angle: 70, size: 52, img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=200" },
                  { r: 130, angle: 125, size: 48, img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200" },
                  { r: 130, angle: 200, size: 54, img: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=200" },
                  { r: 130, angle: 240, size: 42, img: "https://images.unsplash.com/photo-1537151608828-ea2b11777ee8?auto=format&fit=crop&q=80&w=200" },
                  { r: 130, angle: 290, size: 46, img: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=200" },
                  { r: 130, angle: 320, size: 38, img: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&q=80&w=200" },
                ].map((av, i) => (
                  <div 
                    key={`out-${i}`}
                    className="absolute rounded-full border-2 border-white shadow-xl overflow-hidden bg-white"
                    style={{
                      width: `${av.size}px`,
                      height: `${av.size}px`,
                      transform: `rotate(${av.angle}deg) translate(${av.r}px) rotate(-${av.angle}deg)`
                    }}
                  >
                    <img src={av.img} alt="User" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </div>
                ))}
              </div>

              {/* Continue Button */}
              <motion.button
                whileHover={{ scale: 1.01, backgroundColor: "#17a395" }}
                whileTap={{ scale: 0.98 }}
                onClick={nextStep}
                className="w-full py-4 bg-[#1eb5a6] text-white font-[950] rounded-2xl shadow-xl shadow-teal-100 uppercase text-[17px] tracking-tight transition-all"
              >
                Continuar
              </motion.button>
            </motion.div>
          ) : step === 5 ? (
            <motion.div
              key="step5"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="w-full pt-16 pb-20 flex flex-col items-center text-center"
            >
              <h2 className="text-[25px] font-[900] text-[#111] mb-10 leading-tight px-4">
                Qual é o seu objetivo principal?
              </h2>

              <div className="w-full space-y-4">
                {[
                  { title: "Perder peso", img: "https://i.postimg.cc/TwdxQBV3/xs-w3i9d-n4gl8-clipboard-image-1735907079.png" },
                  { title: "Ficar em forma", img: "https://i.postimg.cc/m2zsdYHX/xs-k-EVuk-sng2c-clipboard-image-1735907206.png" },
                  { title: "Melhorar a saúde do coração", img: "https://i.postimg.cc/Xv8SZxTP/xs-p-Ii-Ya-snip3-clipboard-image-1735907141.png" },
                  { title: "Aliviar o estresse", img: "https://i.postimg.cc/ZR7GHnYG/xs-r-UKIe-jbw7q-clipboard-image-1735907131.png" }
                ].map((item, idx) => (
                  <motion.button
                    key={idx}
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={nextStep}
                    className="w-full bg-white border border-gray-200 rounded-2xl p-0 flex items-center justify-between shadow-sm hover:border-[#1eb5a6] transition-colors overflow-hidden"
                  >
                    <span className="text-[16px] font-bold text-gray-700 ml-6">{item.title}</span>
                    <div className="w-[100px] h-[75px]">
                      <img src={item.img} alt={item.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </div>
                  </motion.button>
                ))}
              </div>
            </motion.div>
          ) : step === 6 ? (
            <motion.div
              key="step6"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="w-full pt-16 pb-20 flex flex-col items-center text-center"
            >
              <h2 className="text-[25px] font-[900] text-[#111] mb-10 leading-tight px-4" id="step6-title">
                Como você descreveria seu físico?
              </h2>

              <div className="w-full space-y-4">
                {[
                  { title: "Magra", img: "https://i.postimg.cc/DzgrtbXC/xs-Isnn-U-en1uw-clipboard-image-1735858214.png" },
                  { title: "Falsa magra", img: "https://i.postimg.cc/Rh3w6sbs/xs-3URyg-81aecd80-b4de-4115-82c9-671a8736b811-1.png" },
                  { title: "Sobrepeso", img: "https://i.postimg.cc/pV7fbvmM/xs-lx-Kn9-68e51770-d668-4852-96c5-a4a5c8e5ec6f-1.png" },
                  { title: "Obesa", img: "https://i.postimg.cc/pV7fbvmM/xs-lx-Kn9-68e51770-d668-4852-96c5-a4a5c8e5ec6f-1.png" }
                ].map((item, idx) => (
                  <motion.button
                    key={idx}
                    id={`step6-option-${idx}`}
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={nextStep}
                    className="w-full bg-white border border-gray-200 rounded-xl p-0 flex items-center justify-between shadow-sm hover:border-[#1eb5a6] transition-colors overflow-hidden"
                  >
                    <span className="text-[16px] font-bold text-gray-700 ml-6">{item.title}</span>
                    <div className="w-[100px] h-[65px] bg-gray-50 flex items-center justify-center">
                       <img src={item.img} alt={item.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </div>
                  </motion.button>
                ))}
              </div>
            </motion.div>
          ) : step === 7 ? (
            <motion.div
              key="step7"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="w-full pt-16 pb-20 flex flex-col items-center text-center"
            >
              <h2 className="text-[25px] font-[900] text-[#111] mb-10 leading-tight px-4" id="step7-title">
                Sabemos como mantê-la em forma e saudável a longo prazo
              </h2>

              <div className="w-full max-w-[340px] mb-12" id="step7-infographic">
                <img 
                  src="https://i.postimg.cc/jSK273Wq/lg-J58oe-lg-95eu4-lg-ebvwc-frame-691-1.webp" 
                  alt="Infográfico de progresso" 
                  className="w-full h-auto rounded-lg"
                  referrerPolicy="no-referrer"
                />
              </div>

              <motion.button
                id="step7-continue-btn"
                whileHover={{ scale: 1.01, backgroundColor: "#17a395" }}
                whileTap={{ scale: 0.98 }}
                onClick={nextStep}
                className="w-full py-4 bg-[#1eb5a6] text-white font-[950] rounded-2xl shadow-xl shadow-teal-100 uppercase text-[17px] tracking-tight transition-all"
              >
                Continuar
              </motion.button>
            </motion.div>
          ) : step === 8 ? (
            <motion.div
              key="step8"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="w-full pt-16 pb-20 flex flex-col items-center text-center"
            >
              <h2 className="text-[25px] font-[900] text-[#111] mb-10 leading-tight px-4" id="step8-title">
                Qual corpo você deseja alcançar?
              </h2>

              <div className="w-full space-y-4">
                {[
                  { title: "Curvilínea", img: "https://i.postimg.cc/J7vBGQ3T/xs-f-C4Qm-0xz9u-clipboard-image-1736273853.png" },
                  { title: "Magra", img: "https://i.postimg.cc/5t4XZK1L/xs-Zdc-Np-en1uw-clipboard-image-1735858214.png" },
                  { title: "Normal", img: "https://i.postimg.cc/XJhXBV59/xs-Thm-Fc-lg0tr-clipboard-image-1736273861.png" },
                  { title: "Em forma", img: "https://i.postimg.cc/m2zsdYHX/xs-k-EVuk-sng2c-clipboard-image-1735907206.png" },
                  { title: "Cheia", img: "https://i.postimg.cc/0yqZFSQZ/xs-trw5t-7a8yl-clipboard-image-1736273876.png" }
                ].map((item, idx) => (
                  <motion.button
                    key={idx}
                    id={`step8-option-${idx}`}
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={nextStep}
                    className="w-full bg-white border border-gray-200 rounded-xl p-0 flex items-center justify-between shadow-sm hover:border-[#1eb5a6] transition-colors overflow-hidden"
                  >
                    <span className="text-[16px] font-bold text-gray-700 ml-6">{item.title}</span>
                    <div className="w-[100px] h-[65px] bg-gray-50 flex items-center justify-center">
                       <img src={item.img} alt={item.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </div>
                  </motion.button>
                ))}
              </div>
            </motion.div>
          ) : step === 9 ? (
            <motion.div
              key="step9"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="w-full pt-16 pb-20 flex flex-col items-center text-center"
            >
              <h2 className="text-[25px] font-[900] text-[#111] mb-10 leading-tight px-4" id="step9-title">
                Quais áreas do corpo você quer focar?
              </h2>

              <div className="w-full space-y-4 mb-10">
                {[
                  { title: "Barriga", img: "https://i.postimg.cc/Kzm62V8D/xs-e8zpj-6jtom-clipboard-image-1735908481.png" },
                  { title: "Bunda", img: "https://i.postimg.cc/YSQvV4v1/xs-Ttz-MB-elb3u-clipboard-image-1735908477.png" },
                  { title: "Peito", img: "https://i.postimg.cc/1tHfmLcx/xs-Jy-JLJ-zb8ru-clipboard-image-1735908474.png" },
                  { title: "Pernas", img: "https://i.postimg.cc/RhZqNXXX/xs-s9SQq-9om14-clipboard-image-1735908469.png" }
                ].map((item, idx) => (
                  <button
                    key={idx}
                    id={`step9-option-${idx}`}
                    onClick={() => toggleFocusArea(item.title)}
                    className="w-full bg-white border border-gray-200 rounded-xl p-0 flex items-center shadow-sm transition-all overflow-hidden relative group"
                    style={{ borderColor: focusAreas.includes(item.title) ? "#1eb5a6" : "" }}
                  >
                    <div className="w-[100px] h-[75px] shrink-0">
                      <img src={item.img} alt={item.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </div>
                    <span className="text-[17px] font-bold text-gray-700 ml-6 flex-1 text-left">{item.title}</span>
                    <div className="mr-6">
                      <div className={`w-6 h-6 rounded-md border-2 transition-all flex items-center justify-center ${focusAreas.includes(item.title) ? "bg-[#1eb5a6] border-[#1eb5a6]" : "border-gray-300"}`}>
                        {focusAreas.includes(item.title) && (
                          <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                          </svg>
                        )}
                      </div>
                    </div>
                  </button>
                ))}
              </div>

              <motion.button
                id="step9-continue-btn"
                whileHover={{ scale: 1.01, backgroundColor: "#17a395" }}
                whileTap={{ scale: 0.98 }}
                onClick={nextStep}
                disabled={focusAreas.length === 0}
                className={`w-full py-4 text-white font-[950] rounded-2xl shadow-xl uppercase text-[17px] tracking-tight transition-all ${focusAreas.length > 0 ? "bg-[#1eb5a6] shadow-teal-100 opacity-100" : "bg-gray-300 cursor-not-allowed opacity-70"}`}
              >
                Continuar
              </motion.button>
            </motion.div>
          ) : step === 10 ? (
            <motion.div
              key="step10"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="w-full pt-16 pb-20 flex flex-col items-center text-center"
            >
              <h2 className="text-[23px] font-[900] text-[#111] mb-10 leading-tight px-4" id="step10-title">
                Faz quanto tempo que você se sentiu na sua melhor forma?
              </h2>

              <div className="w-full flex gap-3 items-start">
                <div className="w-[45%] shrink-0">
                  <img 
                    src="https://i.postimg.cc/Y0HZ3sJt/sm-a-Sa-XH-hxret-clipboard-image-1735909168.png" 
                    alt="Melhor forma" 
                    className="w-full rounded-2xl shadow-sm"
                    referrerPolicy="no-referrer"
                    id="step10-main-img"
                  />
                </div>
                <div className="flex-1 space-y-3">
                  {[
                    "0 a 6 meses atrás",
                    "7 a 12 meses atrás",
                    "1 a 3 anos atrás",
                    "Mais de 3 anos atrás"
                  ].map((option, idx) => (
                    <motion.button
                      key={idx}
                      id={`step10-option-${idx}`}
                      whileHover={{ scale: 1.01 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={nextStep}
                      className="w-full bg-white border border-gray-100 rounded-xl py-4 px-4 text-left shadow-sm hover:border-[#1eb5a6] transition-colors"
                    >
                      <span className="text-[13px] font-bold text-gray-700 leading-tight block">
                        {option}
                      </span>
                    </motion.button>
                  ))}
                </div>
              </div>
            </motion.div>
          ) : step === 11 ? (
            <motion.div
              key="step11"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="w-full pt-16 pb-20 flex flex-col items-center text-center px-2"
            >
              <h2 className="text-[23px] font-[900] text-[#111] mb-2 leading-tight" id="step11-title">
                68% das mudanças de peso são influenciadas pelo seu metabolismo
              </h2>
              
              <p className="text-[14px] text-gray-500 font-medium leading-[1.4] mb-8" id="step11-subtitle">
                Mas boas notícias - você está no controle! Ao gerenciar sua ingestão calórica diária, gastos e atividade, você pode atingir suas metas, e estamos aqui para ajudar você
              </p>
 
              <div className="w-full mb-10" id="step11-chart">
                <img 
                  src="https://i.postimg.cc/KcCrdTz7/lg-nqjwo-lg-7348p-lg-s289f-frame-689.webp" 
                  alt="Gráfico de metabolismo" 
                  className="w-full h-auto rounded-xl"
                  referrerPolicy="no-referrer"
                />
              </div>
 
              <motion.button
                id="step11-continue-btn"
                whileHover={{ scale: 1.01, backgroundColor: "#17a395" }}
                whileTap={{ scale: 0.98 }}
                onClick={nextStep}
                className="w-full py-4 bg-[#1eb5a6] text-white font-[950] rounded-2xl shadow-xl shadow-teal-100 uppercase text-[17px] tracking-tight transition-all"
              >
                Continuar
              </motion.button>
            </motion.div>
          ) : step === 12 ? (
            <motion.div
              key="step12"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="w-full pt-16 pb-20 flex flex-col items-center text-center"
            >
              <h2 className="text-[25px] font-[900] text-[#111] mb-10 leading-tight px-4" id="step12-title">
                O que mais te descreve?
              </h2>
 
              <div className="w-full space-y-4">
                {[
                  { title: "Tenho dificuldade em ganhar músculos", icon: "🙄" },
                  { title: "Eu ganho e perco sem esforço", icon: "💪" },
                  { title: "Eu ganho peso facilmente, mas tenho dificuldade para perder", icon: "😬" }
                ].map((item, idx) => (
                  <motion.button
                    key={idx}
                    id={`step12-option-${idx}`}
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={nextStep}
                    className="w-full bg-white border border-gray-200 rounded-2xl py-5 px-6 flex items-center justify-between shadow-sm hover:border-[#1eb5a6] transition-colors"
                  >
                    <span className="text-[14px] font-bold text-gray-700 text-left leading-tight pr-4">
                      {item.title}
                    </span>
                    <span className="text-3xl filter saturate-150 shrink-0">{item.icon}</span>
                  </motion.button>
                ))}
              </div>
            </motion.div>
          ) : step === 13 ? (
            <motion.div
              key="step13"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="w-full pt-16 pb-20 flex flex-col items-center text-center"
            >
              <h2 className="text-[25px] font-[900] text-[#111] mb-10 leading-tight px-4" id="step13-title">
                O que você sabe sobre o jejum intermitente?
              </h2>
 
              <div className="w-full space-y-4">
                {[
                  { title: "Não sei nada", icon: "🤔" },
                  { title: "Já ouvi falar um pouco", icon: "🤷" },
                  { title: "Entendo bastante", icon: "😎" }
                ].map((item, idx) => (
                  <motion.button
                    key={idx}
                    id={`step13-option-${idx}`}
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={nextStep}
                    className="w-full bg-white border border-gray-200 rounded-2xl py-5 px-6 flex items-center justify-between shadow-sm hover:border-[#1eb5a6] transition-colors"
                  >
                    <span className="text-[14px] font-bold text-gray-700 text-left leading-tight pr-4">
                      {item.title}
                    </span>
                    <span className="text-3xl filter saturate-150 shrink-0">{item.icon}</span>
                  </motion.button>
                ))}
              </div>
            </motion.div>
          ) : step === 14 ? (
            <motion.div
              key="step14"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="w-full pt-16 pb-20 flex flex-col items-center text-center px-4"
            >
              <h2 className="text-[25px] font-[900] text-[#111] mb-10 leading-tight" id="step14-title">
                Quando você costuma tomar seu café da manhã?
              </h2>

              <div className="w-full space-y-4">
                {[
                  { title: "Entre 6 e 8 da manhã", img: "https://i.postimg.cc/cLhDyJPK/xs-3Pwl-M-vw9g3-clipboard-image-1735910142.png" },
                  { title: "Entre 8 e 10 da manhã", img: "https://i.postimg.cc/CK6m5Qhg/xs-zu-Ccu-snkbt-clipboard-image-1735910146.png" },
                  { title: "Entre 10h e meio-dia", img: "https://i.postimg.cc/6qC0H6d7/xs-d-Dy-Ru-uijao-clipboard-image-1735910150.png" },
                  { title: "Eu costumo pular o café da manhã", img: "https://i.postimg.cc/gkP4xRWG/xs-XDj-LJ-vgo3d-clipboard-image-1735910154.png" }
                ].map((item, idx) => (
                  <motion.button
                    key={idx}
                    id={`step14-option-${idx}`}
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={nextStep}
                    className="w-full bg-white border border-gray-200 rounded-2xl py-2 px-6 flex items-center justify-between shadow-sm hover:border-[#1eb5a6] transition-colors"
                  >
                    <span className="text-[14px] font-bold text-gray-700 text-left">
                      {item.title}
                    </span>
                    <div className="w-16 h-16 rounded-full overflow-hidden shrink-0 ml-4 border border-gray-50 shadow-sm">
                      <img src={item.img} alt={item.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </div>
                  </motion.button>
                ))}
              </div>
            </motion.div>
          ) : step === 15 ? (
            <motion.div
              key="step15"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="w-full pt-16 pb-20 flex flex-col items-center text-center px-4"
            >
              <h2 className="text-[25px] font-[900] text-[#111] mb-10 leading-tight" id="step15-title">
                Quando você costuma almoçar?
              </h2>

              <div className="w-full space-y-4">
                {[
                  { title: "Entre 10h e 12h", img: "https://i.postimg.cc/L8PHNrWg/xs-52QFI-kax8n-clipboard-image-1735910315.png" },
                  { title: "Entre 12h e 14h", img: "https://i.postimg.cc/1tmsR43H/xs-Db3n-G-r47uq-clipboard-image-1735910319.png" },
                  { title: "Entre 14h e 16h", img: "https://i.postimg.cc/50s1X1H2/xs-ik-PGa-ileg4-clipboard-image-1735910323.png" },
                  { title: "Eu costumo pular o almoço", img: "https://i.postimg.cc/Fzq4xZVH/xs-8QNHS-c4g2k-clipboard-image-1735910327.png" }
                ].map((item, idx) => (
                  <motion.button
                    key={idx}
                    id={`step15-option-${idx}`}
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={nextStep}
                    className="w-full bg-white border border-gray-200 rounded-2xl py-2 px-6 flex items-center justify-between shadow-sm hover:border-[#1eb5a6] transition-colors"
                  >
                    <span className="text-[14px] font-bold text-gray-700 text-left">
                      {item.title}
                    </span>
                    <div className="w-16 h-16 rounded-full overflow-hidden shrink-0 ml-4 border border-gray-50 shadow-sm">
                      <img src={item.img} alt={item.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </div>
                  </motion.button>
                ))}
              </div>
            </motion.div>
          ) : step === 16 ? (
            <motion.div
              key="step16"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="w-full pt-16 pb-20 flex flex-col items-center text-center px-4"
            >
              <h2 className="text-[25px] font-[900] text-[#111] mb-10 leading-tight" id="step16-title">
                Quando você janta?
              </h2>

              <div className="w-full space-y-4">
                {[
                  { title: "Entre 16h e 18h", img: "https://i.postimg.cc/FFxGJzsJ/xs-ohq-D1-xgeq9-clipboard-image-1735910461.png" },
                  { title: "Entre 18h e 20h", img: "https://i.postimg.cc/Dyy6QhSz/xs-0i-KRi-0f3ao-clipboard-image-1735910458.png" },
                  { title: "Entre 20h e 22h", img: "https://i.postimg.cc/ZK7cVQNx/xs-Md-M00-35qd0-clipboard-image-1735910454.png" },
                  { title: "Eu costumo pular o jantar", img: "https://i.postimg.cc/Fzq4xZVH/xs-8QNHS-c4g2k-clipboard-image-1735910327.png" }
                ].map((item, idx) => (
                  <motion.button
                    key={idx}
                    id={`step16-option-${idx}`}
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={nextStep}
                    className="w-full bg-white border border-gray-200 rounded-2xl py-2 px-6 flex items-center justify-between shadow-sm hover:border-[#1eb5a6] transition-colors"
                  >
                    <span className="text-[14px] font-bold text-gray-700 text-left">
                      {item.title}
                    </span>
                    <div className="w-16 h-16 rounded-full overflow-hidden shrink-0 ml-4 border border-gray-50 shadow-sm">
                      <img src={item.img} alt={item.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </div>
                  </motion.button>
                ))}
              </div>
            </motion.div>
          ) : step === 17 ? (
            <motion.div
              key="step17"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="w-full pt-16 pb-20 flex flex-col items-center text-center px-4"
            >
              <h2 className="text-[23px] font-[900] text-[#111] mb-10 leading-tight" id="step17-title">
                Você tem alguma restrição alimentar?
              </h2>

              <div className="w-full space-y-3 mb-10">
                {[
                  { id: "lactose", title: "Sem lactose", sub: "Eu não consumo alimentos com lactose", icon: "🍼" },
                  { id: "gluten", title: "Sem glúten", sub: "Eu evito grãos com glúten", icon: "🍩" },
                  { id: "vegetarian", title: "Vegetariano", sub: "Eu não como carne", icon: "🥦" },
                  { id: "vegan", title: "Vegano", sub: "Eu não consumo produto de origem animal", icon: "🌱" },
                  { id: "fish", title: "Nenhum peixe", sub: "Não como nenhum tipo de peixe", icon: "🐟" },
                  { id: "none", title: "Nenhuma das acima", sub: "Eu como quase tudo", icon: "❌" }
                ].map((item) => (
                  <button
                    key={item.id}
                    id={`step17-option-${item.id}`}
                    onClick={() => {
                      if (item.id === "none") {
                        setDietaryRestrictions(["none"]);
                      } else {
                        setDietaryRestrictions(prev => {
                          const filtered = prev.filter(r => r !== "none");
                          return filtered.includes(item.id) 
                            ? filtered.filter(r => r !== item.id) 
                            : [...filtered, item.id];
                        });
                      }
                    }}
                    className={`w-full bg-white border rounded-2xl p-4 flex items-center shadow-sm transition-all text-left ${dietaryRestrictions.includes(item.id) ? "border-[#1eb5a6]" : "border-gray-200"}`}
                  >
                    <div className="text-3xl filter saturate-[1.2] shrink-0 mr-4">
                      {item.icon}
                    </div>
                    <div className="flex-1">
                      <div className="text-[14px] font-[900] text-gray-800 leading-tight">{item.title}</div>
                      <div className="text-[11px] font-bold text-gray-400 mt-0.5">{item.sub}</div>
                    </div>
                    <div className={`w-6 h-6 rounded-lg border-2 transition-all flex items-center justify-center shrink-0 ml-2 ${dietaryRestrictions.includes(item.id) ? "bg-[#1eb5a6] border-[#1eb5a6]" : "border-gray-300"}`}>
                      {dietaryRestrictions.includes(item.id) && (
                        <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                        </svg>
                      )}
                    </div>
                  </button>
                ))}
              </div>

              <motion.button
                id="step17-continue-btn"
                whileHover={{ scale: 1.01, backgroundColor: "#17a395" }}
                whileTap={{ scale: 0.98 }}
                onClick={nextStep}
                disabled={dietaryRestrictions.length === 0}
                className={`w-full py-4 text-white font-[950] rounded-2xl shadow-xl uppercase text-[17px] tracking-tight transition-all ${dietaryRestrictions.length > 0 ? "bg-[#1eb5a6] shadow-teal-100" : "bg-gray-300 cursor-not-allowed opacity-70"}`}
              >
                Continuar
              </motion.button>
            </motion.div>
          ) : step === 18 ? (
            <motion.div
              key="step18"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="w-full pt-16 pb-20 flex flex-col items-center"
            >
              <h2 className="text-[25px] font-[900] text-[#111] mb-12 text-center leading-tight px-4" id="step18-title">
                Escolha as comidas<br />que você gosta
              </h2>

              <div className="w-full space-y-10 px-4">
                {foodCategories.map((cat, catIdx) => (
                  <div key={catIdx} className="w-full">
                    <div className="flex items-center gap-2 mb-5">
                      <span className="text-xl">{cat.icon}</span>
                      <h3 className="text-[14px] font-[900] text-gray-700 uppercase tracking-wide">{cat.title}</h3>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      {cat.items.map((item, itemIdx) => (
                        <button
                          key={itemIdx}
                          id={`step18-food-${catIdx}-${itemIdx}`}
                          onClick={() => toggleFood(item)}
                          className={`py-3 px-4 rounded-xl border text-[14px] font-medium text-left transition-all ${
                            likedFoods.includes(item) 
                              ? "bg-[#1eb5a6] border-[#1eb5a6] text-white shadow-md shadow-teal-50" 
                              : "bg-white border-gray-100 text-gray-600 hover:border-gray-300"
                          }`}
                        >
                          {item}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className="w-full px-4 mt-12 pb-10">
                {(() => {
                  const canContinue = foodCategories.every(cat => 
                    cat.items.some(item => likedFoods.includes(item))
                  );
                  return (
                    <motion.button
                      id="step18-continue-btn"
                      whileHover={canContinue ? { scale: 1.01, backgroundColor: "#17a395" } : {}}
                      whileTap={canContinue ? { scale: 0.98 } : {}}
                      onClick={canContinue ? nextStep : undefined}
                      disabled={!canContinue}
                      className={`w-full py-5 text-white font-[950] rounded-2xl shadow-xl uppercase text-[17px] tracking-tight transition-all ${
                        canContinue 
                          ? "bg-[#1eb5a6] shadow-teal-100 opacity-100 cursor-pointer" 
                          : "bg-gray-300 shadow-none opacity-70 cursor-not-allowed"
                      }`}
                    >
                      Continuar
                    </motion.button>
                  );
                })()}
              </div>
            </motion.div>
          ) : step === 19 ? (
            <motion.div
              key="step19"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="w-full pt-16 pb-20 flex flex-col items-center text-center px-4"
            >
              <h2 className="text-[25px] font-[900] text-[#111] mb-10 leading-tight" id="step19-title">
                Você prefere cozinhar, comer fora ou pedir comida?
              </h2>

              <div className="w-full space-y-4">
                {[
                  { title: "Cozinhar em casa", icon: "🥘" },
                  { title: "Eu prefiro ir a um restaurante", icon: "🍽️" },
                  { title: "Gosto de pedir comida", icon: "🍟" },
                  { title: "Eu faço um pouco de tudo", icon: "😋" }
                ].map((item, idx) => (
                  <motion.button
                    key={idx}
                    id={`step19-option-${idx}`}
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={nextStep}
                    className="w-full bg-white border border-gray-200 rounded-2xl py-5 px-6 flex items-center justify-between shadow-sm hover:border-[#1eb5a6] transition-colors"
                  >
                    <span className="text-[15px] font-bold text-gray-700 text-left">
                      {item.title}
                    </span>
                    <span className="text-2xl shrink-0 ml-4">
                      {item.icon}
                    </span>
                  </motion.button>
                ))}
              </div>
            </motion.div>
          ) : step === 20 ? (
            <motion.div
              key="step20"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="w-full pt-16 pb-20 flex flex-col items-center text-center px-4"
            >
              <h2 className="text-[25px] font-[900] text-[#111] mb-10 leading-tight" id="step20-title">
                Você precisa de uma pausa no Jejum para o final de semana?
              </h2>

              <div className="w-full space-y-4">
                {[
                  { title: "Claro que sim! Final de semana é para curtir", icon: "👌" },
                  { title: "Não paro nem no fim de semana!", icon: "💪" }
                ].map((item, idx) => (
                  <motion.button
                    key={idx}
                    id={`step20-option-${idx}`}
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={nextStep}
                    className="w-full bg-white border border-gray-200 rounded-2xl py-5 px-6 flex items-center justify-between shadow-sm hover:border-[#1eb5a6] transition-colors"
                  >
                    <span className="text-[15px] font-bold text-gray-700 text-left max-w-[240px]">
                      {item.title}
                    </span>
                    <span className="text-3xl shrink-0 ml-4">
                      {item.icon}
                    </span>
                  </motion.button>
                ))}
              </div>
            </motion.div>
          ) : step === 21 ? (
            <motion.div
              key="step21"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="w-full pt-16 pb-20 flex flex-col items-center px-4"
            >
              <h2 className="text-[23px] font-[900] text-[#111] mb-10 text-center leading-tight" id="step21-title">
                Com que frequência você se exercita?
              </h2>

              <div className="flex w-full gap-4 max-w-sm">
                <div className="w-[45%] h-[380px] rounded-3xl overflow-hidden shadow-lg border border-gray-100 shrink-0">
                  <img 
                    src="https://i.postimg.cc/v8qytQ05/sm-ktp-Wc-o3m9y-clipboard-image-1735930503.png" 
                    alt="Exercise illustration" 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                
                <div className="flex-1 space-y-3">
                  {[
                    "Quase todos os dias",
                    "Várias vezes por semana",
                    "Várias vezes por mês",
                    "Nunca"
                  ].map((option, idx) => (
                    <motion.button
                      key={idx}
                      id={`step21-option-${idx}`}
                      whileHover={{ scale: 1.02, borderColor: "#1eb5a6" }}
                      whileTap={{ scale: 0.98 }}
                      onClick={nextStep}
                      className="w-full bg-white border border-gray-200 rounded-2xl p-4 text-left shadow-sm transition-colors h-[86px] flex items-center justify-center text-center"
                    >
                      <span className="text-[13px] font-bold text-gray-700 leading-tight">
                        {option}
                      </span>
                    </motion.button>
                  ))}
                </div>
              </div>
            </motion.div>
          ) : step === 22 ? (
            <motion.div
              key="step22"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="w-full pt-16 pb-20 flex flex-col items-center px-4"
            >
              <h2 className="text-[23px] font-[900] text-[#111] mb-10 text-center leading-tight" id="step22-title">
                Como é a sua rotina de trabalho?
              </h2>

              <div className="flex w-full gap-4 max-w-sm">
                <div className="w-[45%] h-[380px] rounded-3xl overflow-hidden shadow-lg border border-gray-100 shrink-0">
                  <img 
                    src="https://i.postimg.cc/WbNnTVjs/sm-xfh-QL-94l13-clipboard-image-1735912878.png" 
                    alt="Work routine illustration" 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                
                <div className="flex-1 space-y-3">
                  {[
                    "das 09:00 às 18:00",
                    "Turnos noturnos",
                    "Meu horário é flexível",
                    "Estou aposentada"
                  ].map((option, idx) => (
                    <motion.button
                      key={idx}
                      id={`step22-option-${idx}`}
                      whileHover={{ scale: 1.02, borderColor: "#1eb5a6" }}
                      whileTap={{ scale: 0.98 }}
                      onClick={nextStep}
                      className="w-full bg-white border border-gray-200 rounded-2xl p-4 text-left shadow-sm transition-colors h-[86px] flex items-center justify-center text-center"
                    >
                      <span className="text-[13px] font-bold text-gray-700 leading-tight">
                        {option}
                      </span>
                    </motion.button>
                  ))}
                </div>
              </div>
            </motion.div>
          ) : step === 23 ? (
            <motion.div
              key="step23"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="w-full pt-16 pb-20 flex flex-col items-center text-center px-4"
            >
              <h2 className="text-[25px] font-[900] text-[#111] mb-10 leading-tight" id="step23-title">
                Como você descreve<br />o seu dia a dia?
              </h2>

              <div className="w-full space-y-4">
                {[
                  { title: "Eu passo a maior parte do dia sentado", icon: "💻" },
                  { title: "Um pouco sentado e um pouco caminhando", icon: "🪑" },
                  { title: "Fico em pé o dia todo", icon: "🚶" }
                ].map((item, idx) => (
                  <motion.button
                    key={idx}
                    id={`step23-option-${idx}`}
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={nextStep}
                    className="w-full bg-white border border-gray-200 rounded-2xl py-5 px-6 flex items-center justify-between shadow-sm hover:border-[#1eb5a6] transition-colors"
                  >
                    <span className="text-[15px] font-bold text-gray-700 text-left max-w-[240px]">
                      {item.title}
                    </span>
                    <span className="text-3xl shrink-0 ml-4">
                      {item.icon}
                    </span>
                  </motion.button>
                ))}
              </div>
            </motion.div>
          ) : step === 24 ? (
            <motion.div
              key="step24"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="w-full pt-16 pb-20 flex flex-col items-center text-center px-4"
            >
              <h2 className="text-[25px] font-[900] text-[#111] mb-10 leading-tight" id="step24-title">
                Você fica sem fôlego depois de subir um lance de escadas?
              </h2>

              <div className="w-full space-y-4">
                {[
                  { title: "Fico tão sem fôlego que não consigo falar", icon: "🥵" },
                  { title: "Fico um pouco sem fôlego, mas consigo falar", icon: "💨" },
                  { title: "Fico bem depois de um lance de escadas", icon: "🙂" },
                  { title: "Eu consigo subir alguns lances de escada facilmente", icon: "🚀" }
                ].map((item, idx) => (
                  <motion.button
                    key={idx}
                    id={`step24-option-${idx}`}
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={nextStep}
                    className="w-full bg-white border border-gray-200 rounded-2xl py-5 px-6 flex items-center justify-between shadow-sm hover:border-[#1eb5a6] transition-colors"
                  >
                    <span className="text-[15px] font-bold text-gray-700 text-left max-w-[240px]">
                      {item.title}
                    </span>
                    <span className="text-3xl shrink-0 ml-4">
                      {item.icon}
                    </span>
                  </motion.button>
                ))}
              </div>
            </motion.div>
          ) : step === 25 ? (
            <motion.div
              key="step25"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="w-full pt-16 pb-20 flex flex-col items-center text-center px-4"
            >
              <h2 className="text-[25px] font-[900] text-[#111] mb-10 leading-tight" id="step25-title">
                Com que frequência você sai para caminhar?
              </h2>

              <div className="w-full space-y-4">
                {[
                  { title: "Quase todos os dias", icon: "😎" },
                  { title: "3 a 4 vezes por semana", icon: "💪" },
                  { title: "1 a 2 vezes por semana", icon: "😊" },
                  { title: "Mais de uma vez por mês", icon: "👍" }
                ].map((item, idx) => (
                  <motion.button
                    key={idx}
                    id={`step25-option-${idx}`}
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={nextStep}
                    className="w-full bg-white border border-gray-200 rounded-2xl py-5 px-6 flex items-center justify-between shadow-sm hover:border-[#1eb5a6] transition-colors"
                  >
                    <span className="text-[15px] font-bold text-gray-700 text-left max-w-[240px]">
                      {item.title}
                    </span>
                    <span className="text-3xl shrink-0 ml-4">
                      {item.icon}
                    </span>
                  </motion.button>
                ))}
              </div>
            </motion.div>
          ) : step === 26 ? (
            <motion.div
              key="step26"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="w-full pt-16 pb-20 flex flex-col items-center px-4"
            >
              <h2 className="text-[23px] font-[900] text-[#111] mb-10 text-center leading-tight" id="step26-title">
                Quantas horas você<br />costuma dormir?
              </h2>

              <div className="flex w-full gap-4 max-w-sm">
                <div className="w-[45%] h-[380px] rounded-3xl overflow-hidden shadow-lg border border-gray-100 shrink-0">
                  <img 
                    src="https://i.postimg.cc/7PW382B2/sm-Md-Int-k8ivq-clipboard-image-1735913199.png" 
                    alt="Sleep illustration" 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                
                <div className="flex-1 space-y-3">
                  {[
                    "Durmo pouco (menos de 5 horas)",
                    "Eu consigo dormir um pouco (5-6 horas)",
                    "Eu durmo muito e bem (7-8 horas)",
                    "Gosto de dormir até mais tarde (mais de 8 horas)"
                  ].map((option, idx) => (
                    <motion.button
                      key={idx}
                      id={`step26-option-${idx}`}
                      whileHover={{ scale: 1.02, borderColor: "#1eb5a6" }}
                      whileTap={{ scale: 0.98 }}
                      onClick={nextStep}
                      className="w-full bg-white border border-gray-200 rounded-2xl p-4 text-left shadow-sm transition-colors h-[86px] flex items-center justify-center text-center"
                    >
                      <span className="text-[13px] font-bold text-gray-700 leading-tight">
                        {option}
                      </span>
                    </motion.button>
                  ))}
                </div>
              </div>
            </motion.div>
          ) : step === 27 ? (
            <motion.div
              key="step27"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="w-full pt-16 pb-20 flex flex-col items-center px-4"
            >
              <h2 className="text-[23px] font-[900] text-[#111] mb-10 text-center leading-tight" id="step27-title">
                Qual é a sua ingestão<br />diária de água?
              </h2>

              <div className="flex w-full gap-4 max-w-sm">
                <div className="w-[45%] h-[380px] rounded-3xl overflow-hidden shadow-lg border border-gray-100 shrink-0">
                  <img 
                    src="https://i.postimg.cc/DZdvTH3m/sm-jwz-IH-xc1wy-clipboard-image-1735930340.png" 
                    alt="Water intake illustration" 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                
                <div className="flex-1 space-y-3">
                  {[
                    "Eu só tomo café ou chá",
                    "Cerca de 2 copos",
                    "2 a 6 copos",
                    "Mais de 6 copos"
                  ].map((option, idx) => (
                    <motion.button
                      key={idx}
                      id={`step27-option-${idx}`}
                      whileHover={{ scale: 1.02, borderColor: "#1eb5a6" }}
                      whileTap={{ scale: 0.98 }}
                      onClick={nextStep}
                      className="w-full bg-white border border-gray-200 rounded-2xl p-4 text-left shadow-sm transition-colors h-[86px] flex items-center justify-center text-center"
                    >
                      <span className="text-[13px] font-bold text-gray-700 leading-tight">
                        {option}
                      </span>
                    </motion.button>
                  ))}
                </div>
              </div>
            </motion.div>
          ) : step === 28 ? (
            <motion.div
              key="step28"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="w-full pt-16 pb-20 flex flex-col items-center text-center px-4"
            >
              <h2 className="text-[25px] font-[900] text-[#111] mb-10 leading-tight" id="step28-title">
                Você tem algum desses problemas?
              </h2>

              <div className="w-full space-y-4 mb-10">
                {[
                  { id: "knees", title: "Joelhos sensíveis", img: "https://i.postimg.cc/HWhKL3Ws/xs-Ckk-OA-jiowq-clipboard-image-1735930927.png" },
                  { id: "back", title: "Costas sensíveis", img: "https://i.postimg.cc/xTNZNHqb/xs-UHOc-K-gkcw3-clipboard-image-1735930931.png" },
                  { id: "none", title: "Nenhuma das acima", img: "https://i.postimg.cc/FHtByRLQ/xs-n-Nm-OB-mu3yc-clipboard-image-1735930935.png" }
                ].map((item) => (
                  <button
                    key={item.id}
                    id={`step28-option-${item.id}`}
                    onClick={() => {
                      if (item.id === "none") {
                        setHealthIssues(["none"]);
                      } else {
                        setHealthIssues(prev => {
                          const filtered = prev.filter(i => i !== "none");
                          return filtered.includes(item.id) 
                            ? filtered.filter(i => i !== item.id) 
                            : [...filtered, item.id];
                        });
                      }
                    }}
                    className={`w-full bg-white border rounded-2xl p-0 flex items-center shadow-sm transition-all overflow-hidden relative group ${healthIssues.includes(item.id) ? "border-[#1eb5a6]" : "border-gray-200"}`}
                  >
                    <div className="w-[100px] h-[75px] shrink-0 border-r border-gray-100">
                      <img src={item.img} alt={item.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </div>
                    
                    <span className="text-[16px] font-bold text-gray-700 ml-6 flex-1 text-left">{item.title}</span>
                    
                    <div className="mr-6">
                      <div className={`w-6 h-6 rounded-md border-2 transition-all flex items-center justify-center ${healthIssues.includes(item.id) ? "bg-[#1eb5a6] border-[#1eb5a6]" : "border-gray-300"}`}>
                        {healthIssues.includes(item.id) && (
                          <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                          </svg>
                        )}
                      </div>
                    </div>
                  </button>
                ))}
              </div>

              <motion.button
                id="step28-continue-btn"
                whileHover={{ scale: 1.01, backgroundColor: "#17a395" }}
                whileTap={{ scale: 0.98 }}
                onClick={nextStep}
                disabled={healthIssues.length === 0}
                className={`w-full py-4 text-white font-[950] rounded-2xl shadow-xl uppercase text-[17px] tracking-tight transition-all ${healthIssues.length > 0 ? "bg-[#1eb5a6] shadow-teal-100" : "bg-gray-300 cursor-not-allowed opacity-70"}`}
              >
                Continuar
              </motion.button>
            </motion.div>
          ) : step === 29 ? (
            <motion.div
              key="step29"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="w-full pt-14 pb-20 flex flex-col items-center text-center px-4"
            >
              <h2 className="text-[23px] font-[900] text-[#111] mb-10 leading-tight" id="step29-title">
                Você tem algum desses hábitos que podem estar atrapalhando sua vida?
              </h2>

              <div className="w-full space-y-4 mb-10">
                {[
                  { id: "late-night", title: "Eu como tarde da noite", icon: "💤" },
                  { id: "sweets", title: "Não consigo parar de comer doces", icon: "🍫" },
                  { id: "soda", title: "Eu amo refrigerantes", icon: "🥤" },
                  { id: "salty", title: "Eu adoro alimentos gordurosos ou salgados", icon: "🧂" },
                  { id: "none", title: "Nenhuma das acima", icon: "❌" }
                ].map((item) => (
                  <button
                    key={item.id}
                    id={`step29-option-${item.id}`}
                    onClick={() => {
                      if (item.id === "none") {
                        setHabits(["none"]);
                      } else {
                        setHabits(prev => {
                          const filtered = prev.filter(i => i !== "none");
                          return filtered.includes(item.id) 
                            ? filtered.filter(i => i !== item.id) 
                            : [...filtered, item.id];
                        });
                      }
                    }}
                    className={`w-full bg-white border rounded-2xl py-4 px-6 flex items-center shadow-sm transition-all relative ${habits.includes(item.id) ? "border-[#1eb5a6]" : "border-gray-200"}`}
                  >
                    <span className="text-2xl mr-4 shrink-0">{item.icon}</span>
                    <span className="text-[14px] font-bold text-gray-700 flex-1 text-left leading-tight">{item.title}</span>
                    
                    <div className="ml-4">
                      <div className={`w-6 h-6 rounded-md border-2 transition-all flex items-center justify-center ${habits.includes(item.id) ? "bg-[#1eb5a6] border-[#1eb5a6]" : "border-gray-300"}`}>
                        {habits.includes(item.id) && (
                          <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                          </svg>
                        )}
                      </div>
                    </div>
                  </button>
                ))}
              </div>

              <motion.button
                id="step29-continue-btn"
                whileHover={{ scale: 1.01, backgroundColor: "#17a395" }}
                whileTap={{ scale: 0.98 }}
                onClick={nextStep}
                disabled={habits.length === 0}
                className={`w-full py-4 text-white font-[950] rounded-2xl shadow-xl uppercase text-[17px] tracking-tight transition-all ${habits.length > 0 ? "bg-[#1eb5a6] shadow-teal-100" : "bg-gray-300 cursor-not-allowed opacity-70"}`}
              >
                Continuar
              </motion.button>
            </motion.div>
          ) : step === 30 ? (
            <motion.div
              key="step30"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="w-full pt-14 pb-20 flex flex-col items-center text-center px-4"
            >
              <h2 className="text-[23px] font-[900] text-[#111] mb-8 leading-tight" id="step30-title">
                Não é só o seu corpo! Veja como o Jejum pode mudar o seu rosto!
              </h2>

              <div className="w-full max-w-[340px] mb-8 rounded-[32px] overflow-hidden shadow-2xl border border-gray-100">
                <img 
                  src="https://i.postimg.cc/dVkTYsHk/lg-Rmkyp-nc2tx-image-2050-2-1.png" 
                  alt="Face transformation" 
                  className="w-full h-auto object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>

              <p className="text-[14px] text-gray-600 font-medium leading-relaxed mb-10 px-2">
                Perder peso através do jejum ajuda a reduzir gordura e inchaço no rosto, principalmente ao redor dos olhos, queixo e mandíbula, deixando sua pele com aparência mais jovem e saudável.
              </p>

              <motion.button
                id="step30-continue-btn"
                whileHover={{ scale: 1.01, backgroundColor: "#17a395" }}
                whileTap={{ scale: 0.98 }}
                onClick={nextStep}
                className="w-full py-4 bg-[#1eb5a6] text-white font-[950] rounded-2xl shadow-xl uppercase text-[17px] tracking-tight shadow-teal-100"
              >
                Continuar
              </motion.button>
            </motion.div>
          ) : step === 31 ? (
            <motion.div
              key="step31"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="w-full pt-14 pb-20 flex flex-col items-center text-center px-4"
            >
              <h2 className="text-[23px] font-[900] text-[#111] mb-10 leading-tight" id="step31-title">
                Algum desses acontecimentos fez você ganhar peso nos últimos anos?
              </h2>

              <div className="w-full space-y-3 mb-10">
                {[
                  { id: "marriage", title: "Casamento ou relacionamento", icon: "👰" },
                  { id: "busy-routine", title: "Rotina corrida com trabalho ou família", icon: "😫" },
                  { id: "financial", title: "Dificuldades financeiras", icon: "💰" },
                  { id: "injury", title: "Lesão ou incapacidade", icon: "🏥" },
                  { id: "stress", title: "Estresse ou problemas de saúde mental", icon: "😖" },
                  { id: "metabolism", title: "Metabolismo mais lento devido a idade", icon: "👵" },
                  { id: "post-treatment", title: "Complicações pós-tratamentos", icon: "🩺" },
                  { id: "none", title: "Nenhuma das acima", icon: "❌" }
                ].map((item) => (
                  <button
                    key={item.id}
                    id={`step31-option-${item.id}`}
                    onClick={() => {
                      if (item.id === "none") {
                        setWeightGainReasons(["none"]);
                      } else {
                        setWeightGainReasons(prev => {
                          const filtered = prev.filter(i => i !== "none");
                          return filtered.includes(item.id) 
                            ? filtered.filter(i => i !== item.id) 
                            : [...filtered, item.id];
                        });
                      }
                    }}
                    className={`w-full bg-white border rounded-2xl py-3 px-6 flex items-center shadow-sm transition-all relative ${weightGainReasons.includes(item.id) ? "border-[#1eb5a6]" : "border-gray-200"}`}
                  >
                    <span className="text-2xl mr-4 shrink-0">{item.icon}</span>
                    <span className="text-[13px] font-bold text-gray-700 flex-1 text-left leading-tight">{item.title}</span>
                    
                    <div className="ml-4">
                      <div className={`w-6 h-6 rounded-md border-2 transition-all flex items-center justify-center ${weightGainReasons.includes(item.id) ? "bg-[#1eb5a6] border-[#1eb5a6]" : "border-gray-300"}`}>
                        {weightGainReasons.includes(item.id) && (
                          <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                          </svg>
                        )}
                      </div>
                    </div>
                  </button>
                ))}
              </div>

              <motion.button
                id="step31-continue-btn"
                whileHover={{ scale: 1.01, backgroundColor: "#17a395" }}
                whileTap={{ scale: 0.98 }}
                onClick={nextStep}
                disabled={weightGainReasons.length === 0}
                className={`w-full py-4 text-white font-[950] rounded-2xl shadow-xl uppercase text-[17px] tracking-tight transition-all ${weightGainReasons.length > 0 ? "bg-[#1eb5a6] shadow-teal-100" : "bg-gray-300 cursor-not-allowed opacity-70"}`}
              >
                Continuar
              </motion.button>
            </motion.div>
          ) : step === 32 ? (
            <motion.div
              key="step32"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="w-full pt-16 pb-20 flex flex-col items-center text-center px-4"
            >
              <h2 className="text-[25px] font-[900] text-[#111] mb-12 leading-tight" id="step32-title">
                Quão motivado você está para perder peso?
              </h2>

              <div className="w-full space-y-4">
                {[
                  { id: "curiosity", title: "Estou tentando fazer o jejum apenas por curiosidade", icon: "🤔" },
                  { id: "determined", title: "Estou determinado a diminuir um ou dois tamanhos", icon: "🤘" },
                  { id: "unstoppable", title: "Eu não vou parar até atingir meu peso ideal", icon: "🔥" }
                ].map((item) => (
                  <button
                    key={item.id}
                    id={`step32-option-${item.id}`}
                    onClick={() => {
                      setMotivation(item.id);
                      setTimeout(nextStep, 300);
                    }}
                    className={`w-full bg-white border rounded-2xl py-5 px-6 flex items-center shadow-sm transition-all hover:border-[#1eb5a6] active:scale-[0.98] ${motivation === item.id ? "border-[#1eb5a6] bg-[#f0faf9]" : "border-gray-200"}`}
                  >
                    <span className="text-3xl mr-5 shrink-0">{item.icon}</span>
                    <span className="text-[14px] font-bold text-gray-700 flex-1 text-left leading-tight">{item.title}</span>
                  </button>
                ))}
              </div>
            </motion.div>
          ) : step === 33 ? (
            <motion.div
              key="step33"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="w-full pt-16 pb-20 flex flex-col items-center text-center px-4"
            >
              <h2 className="text-[25px] font-[900] text-[#111] mb-8 leading-tight" id="step33-title">
                Qual é a sua altura?
              </h2>

              <div className="inline-flex p-1 bg-gray-100 rounded-full mb-10">
                <button
                  onClick={() => setHeightUnit("cm")}
                  className={`px-6 py-1.5 rounded-full text-[14px] font-bold transition-all ${heightUnit === "cm" ? "bg-[#1eb5a6] text-white shadow-sm" : "text-gray-400"}`}
                >
                  cm
                </button>
                <button
                  onClick={() => setHeightUnit("pol")}
                  className={`px-6 py-1.5 rounded-full text-[14px] font-bold transition-all ${heightUnit === "pol" ? "bg-[#1eb5a6] text-white shadow-sm" : "text-gray-400"}`}
                >
                  pol
                </button>
              </div>

              <div className="flex items-baseline mb-6">
                <span className="text-[48px] font-[950] text-[#111]">{height}</span>
                <span className="text-[18px] font-bold text-[#111] ml-1">{heightUnit}</span>
              </div>

              <div className="relative w-full h-32 flex items-center justify-center overflow-hidden mb-12 border-b border-gray-100">
                <div 
                  className="flex items-end gap-[10px] transition-transform duration-100 ease-out h-20"
                  style={{ transform: `translateX(${(170 - height) * 12}px)` }}
                >
                  {Array.from({ length: 141 }, (_, i) => i + 90).map((val) => (
                    <div key={val} className="flex flex-col items-center shrink-0">
                      <div className={`w-[2px] bg-gray-300 rounded-full ${val % 10 === 0 ? "h-12 bg-gray-400" : val % 5 === 0 ? "h-8" : "h-5"}`} />
                      {val % 10 === 0 && <span className="text-[14px] text-gray-400 mt-2 font-bold">{val}</span>}
                    </div>
                  ))}
                </div>
                
                <div className="absolute inset-0 flex flex-col items-center pointer-events-none">
                  <div className="flex-1" />
                  <div className="w-[3px] h-12 bg-[#1eb5a6] rounded-full z-10" />
                  <div className="w-0 h-0 border-l-[10px] border-l-transparent border-r-[10px] border-r-transparent border-b-[10px] border-b-[#1eb5a6] -mt-1 z-10" />
                </div>

                <input 
                  type="range"
                  min="90"
                  max="230"
                  value={height}
                  onChange={(e) => setHeight(Number(e.target.value))}
                  className="absolute inset-0 opacity-0 cursor-ew-resize z-20"
                />
              </div>

              <p className="text-[13px] text-gray-400 font-bold mb-10 uppercase tracking-wider">Arraste para ajustar</p>

              <motion.button
                id="step33-continue-btn"
                whileHover={{ scale: 1.01, backgroundColor: "#17a395" }}
                whileTap={{ scale: 0.98 }}
                onClick={nextStep}
                className="w-full py-4 bg-[#1eb5a6] text-white font-[950] rounded-2xl shadow-xl uppercase text-[17px] tracking-tight shadow-teal-100"
              >
                Continuar
              </motion.button>
            </motion.div>
          ) : step === 34 ? (
            <motion.div
              key="step34"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="w-full pt-16 pb-20 flex flex-col items-center text-center px-4"
            >
              <h2 className="text-[25px] font-[900] text-[#111] mb-8 leading-tight" id="step34-title">
                Qual é o seu peso atual?
              </h2>

              <div className="inline-flex p-1 bg-gray-100 rounded-full mb-10">
                <button
                  onClick={() => setWeightUnit("kg")}
                  className={`px-6 py-1.5 rounded-full text-[14px] font-bold transition-all ${weightUnit === "kg" ? "bg-[#1eb5a6] text-white shadow-sm" : "text-gray-400"}`}
                >
                  kg
                </button>
                <button
                  onClick={() => setWeightUnit("lb")}
                  className={`px-6 py-1.5 rounded-full text-[14px] font-bold transition-all ${weightUnit === "lb" ? "bg-[#1eb5a6] text-white shadow-sm" : "text-gray-400"}`}
                >
                  lb
                </button>
              </div>

              <div className="flex items-baseline mb-6">
                <span className="text-[48px] font-[950] text-[#111]">{weight}</span>
                <span className="text-[18px] font-bold text-[#111] ml-1">{weightUnit}</span>
              </div>

              <div className="relative w-full h-32 flex items-center justify-center overflow-hidden mb-12 border-b border-gray-100">
                <div 
                  className="flex items-end gap-[10px] transition-transform duration-100 ease-out h-20"
                  style={{ transform: `translateX(${(70 - weight) * 12}px)` }}
                >
                  {Array.from({ length: 171 }, (_, i) => i + 30).map((val) => (
                    <div key={val} className="flex flex-col items-center shrink-0">
                      <div className={`w-[2px] bg-gray-300 rounded-full ${val % 10 === 0 ? "h-12 bg-gray-400" : val % 5 === 0 ? "h-8" : "h-5"}`} />
                      {val % 10 === 0 && <span className="text-[14px] text-gray-400 mt-2 font-bold">{val}</span>}
                    </div>
                  ))}
                </div>
                
                <div className="absolute inset-0 flex flex-col items-center pointer-events-none">
                  <div className="flex-1" />
                  <div className="w-[3px] h-12 bg-[#1eb5a6] rounded-full z-10" />
                  <div className="w-0 h-0 border-l-[10px] border-l-transparent border-r-[10px] border-r-transparent border-b-[10px] border-b-[#1eb5a6] -mt-1 z-10" />
                </div>

                <input 
                  type="range"
                  min="30"
                  max="200"
                  value={weight}
                  onChange={(e) => setWeight(Number(e.target.value))}
                  className="absolute inset-0 opacity-0 cursor-ew-resize z-20"
                />
              </div>

              <p className="text-[13px] text-gray-400 font-bold mb-10 uppercase tracking-wider">Arraste para ajustar</p>

              <motion.button
                id="step34-continue-btn"
                whileHover={{ scale: 1.01, backgroundColor: "#17a395" }}
                whileTap={{ scale: 0.98 }}
                onClick={nextStep}
                className="w-full py-4 bg-[#1eb5a6] text-white font-[950] rounded-2xl shadow-xl uppercase text-[17px] tracking-tight shadow-teal-100"
              >
                Continuar
              </motion.button>
            </motion.div>
          ) : step === 35 ? (
            <motion.div
              key="step35"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="w-full pt-16 pb-20 flex flex-col items-center text-center px-4"
            >
              <h2 className="text-[25px] font-[900] text-[#111] mb-8 leading-tight" id="step35-title">
                Qual é o seu peso desejado?
              </h2>

              <div className="inline-flex p-1 bg-gray-100 rounded-full mb-10">
                <button
                  onClick={() => setWeightUnit("kg")}
                  className={`px-6 py-1.5 rounded-full text-[14px] font-bold transition-all ${weightUnit === "kg" ? "bg-[#1eb5a6] text-white shadow-sm" : "text-gray-400"}`}
                >
                  kg
                </button>
                <button
                  onClick={() => setWeightUnit("lb")}
                  className={`px-6 py-1.5 rounded-full text-[14px] font-bold transition-all ${weightUnit === "lb" ? "bg-[#1eb5a6] text-white shadow-sm" : "text-gray-400"}`}
                >
                  lb
                </button>
              </div>

              <div className="flex items-baseline mb-6">
                <span className="text-[48px] font-[950] text-[#111]">{targetWeight}</span>
                <span className="text-[18px] font-bold text-[#111] ml-1">{weightUnit}</span>
              </div>

              <div className="relative w-full h-32 flex items-center justify-center overflow-hidden mb-8 border-b border-gray-100">
                <div 
                  className="flex items-end gap-[10px] transition-transform duration-100 ease-out h-20"
                  style={{ transform: `translateX(${(70 - targetWeight) * 12}px)` }}
                >
                  {Array.from({ length: 171 }, (_, i) => i + 30).map((val) => (
                    <div key={val} className="flex flex-col items-center shrink-0">
                      <div className={`w-[2px] bg-gray-300 rounded-full ${val % 10 === 0 ? "h-12 bg-gray-400" : val % 5 === 0 ? "h-8" : "h-5"}`} />
                      {val % 10 === 0 && <span className="text-[14px] text-gray-400 mt-2 font-bold">{val}</span>}
                    </div>
                  ))}
                </div>
                
                <div className="absolute inset-0 flex flex-col items-center pointer-events-none">
                  <div className="flex-1" />
                  <div className="w-[3px] h-12 bg-[#1eb5a6] rounded-full z-10" />
                  <div className="w-0 h-0 border-l-[10px] border-l-transparent border-r-[10px] border-r-transparent border-b-[10px] border-b-[#1eb5a6] -mt-1 z-10" />
                </div>

                <input 
                  type="range"
                  min="30"
                  max="200"
                  value={targetWeight}
                  onChange={(e) => setTargetWeight(Number(e.target.value))}
                  className="absolute inset-0 opacity-0 cursor-ew-resize z-20"
                />
              </div>

              <p className="text-[13px] text-gray-400 font-bold mb-10 uppercase tracking-wider">Arraste para ajustar</p>

              <div className="w-full bg-[#e8f1ff] rounded-[22px] p-6 text-left mb-8 transition-all border border-blue-50 shadow-sm shadow-blue-50">
                <h3 className="text-[#3b82f6] font-black text-[15px] mb-2">O seu IMC está fora do ideal!</h3>
                <p className="text-[#4b5563] text-[13.5px] font-medium leading-relaxed">
                  É hora de cuidar do seu peso! Vamos usar suas informações para criar um plano personalizado para você, que acelera o metabolismo, ajuda na perda de peso, fortalece e melhora a saúde do coração.
                </p>
              </div>

              <motion.button
                id="step35-continue-btn"
                whileHover={{ scale: 1.01, backgroundColor: "#17a395" }}
                whileTap={{ scale: 0.98 }}
                onClick={nextStep}
                className="w-full py-4 bg-[#1eb5a6] text-white font-[950] rounded-2xl shadow-xl uppercase text-[17px] tracking-tight shadow-teal-100"
              >
                Continuar
              </motion.button>
            </motion.div>
          ) : step === 36 ? (
            <motion.div
              key="step36"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="w-full pt-16 pb-20 flex flex-col items-center text-center px-4"
            >
              <h2 className="text-[25px] font-[900] text-[#111] mb-12 leading-tight" id="step36-title">
                Qual é a sua idade exata?
              </h2>

              <div className="w-full mb-12">
                <input
                  type="number"
                  id="age-input"
                  placeholder="Digite sua idade..."
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  className="w-full bg-white border border-gray-200 rounded-2xl py-5 px-6 text-[16px] font-medium focus:border-[#1eb5a6] focus:ring-1 focus:ring-[#1eb5a6] outline-none transition-all placeholder:text-gray-300 shadow-sm"
                />
              </div>

              <div className="w-full bg-[#e8f1ff] rounded-[22px] p-6 text-left mb-10 transition-all border border-blue-50 shadow-sm shadow-blue-50">
                <h3 className="text-[#3b82f6] font-black text-[15px] mb-2 leading-tight">
                  Vamos usar essa informação para criar seu plano personalizado!
                </h3>
                <p className="text-[#4b5563] text-[13px] font-medium leading-relaxed">
                  Pessoas mais velhas tendem a ter mais gordura corporal do que pessoas mais jovens com o mesmo IMC, por isso vamos personalizar para você.
                </p>
              </div>

              <motion.button
                id="step36-continue-btn"
                whileHover={{ scale: 1.01, backgroundColor: "#17a395" }}
                whileTap={{ scale: 0.98 }}
                onClick={nextStep}
                disabled={!age}
                className="w-full py-4 bg-[#1eb5a6] text-white font-[950] rounded-2xl shadow-xl uppercase text-[17px] tracking-tight shadow-teal-100 disabled:bg-gray-300 disabled:cursor-not-allowed disabled:opacity-70 disabled:shadow-none"
              >
                Continuar
              </motion.button>
            </motion.div>
          ) : step === 37 ? (
            <motion.div
              key="step37"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="w-full pt-16 pb-20 flex flex-col items-center text-center px-4"
            >
              <h2 className="text-[23px] font-[950] text-[#111] mb-12 leading-tight max-w-[280px]" id="step37-title">
                Resumo do seu nível de condicionamento físico
              </h2>

              <div className="w-full mb-10">
                <div className="flex justify-between items-end mb-2">
                  <div className="text-left">
                    <p className="text-[13px] font-black text-[#111] tracking-tight">Índice de massa corporal (IMC)</p>
                    <p className="text-[12px] text-gray-400 font-bold">Normal - entre 18,4 e 25</p>
                  </div>
                  <span className="text-[13px] font-black text-gray-400">83%</span>
                </div>

                <div className="relative w-full h-[12px] rounded-full overflow-visible mb-2">
                   {/* Gradient background bar */}
                  <div className="absolute inset-0 rounded-full bg-linear-to-r from-[#24c7b8] via-[#f9c233] to-[#e63946]" />
                  
                  {/* Animated selector */}
                  <motion.div 
                    initial={{ left: "0%" }}
                    animate={{ left: "83%" }}
                    transition={{ duration: 1.5, ease: "easeOut", delay: 0.2 }}
                    className="absolute top-1/2 -translate-y-1/2 -ml-[11px] z-10"
                  >
                    <div className="w-[22px] h-[22px] bg-white rounded-full border-[5px] border-[#1eb5a6] shadow-md shadow-teal-900/10" />
                  </motion.div>
                </div>

                <div className="flex justify-between text-[11px] font-bold text-gray-400 px-1">
                  <span>Anormal</span>
                  <span>Normal</span>
                  <span>Obesa</span>
                </div>
              </div>

              <div className="w-full max-w-[220px] mb-8">
                <img 
                  src="https://i.postimg.cc/bN8PxpS0/sm-Ta-Jw-B-6zfxb-fastingunimealcom-fasting-woman-step-summarysurface-pro-7-1.png" 
                  alt="Body Summary Illustration" 
                  className="w-full h-auto"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="w-full bg-[#fdf8d1] rounded-[24px] p-6 text-left mb-10 border border-yellow-50 shadow-sm shadow-yellow-50/50">
                <h3 className="text-[#a1820a] font-black text-[15px] mb-3">Sua situação é preocupante!</h3>
                <p className="text-[#7d6f3e] text-[13px] font-medium leading-[1.6]">
                  Parabéns por dar o primeiro passo. Vamos criar um plano personalizado para acelerar seu metabolismo, aumentar sua força e melhorar sua saúde.
                </p>
              </div>

              <motion.button
                id="step37-continue-btn"
                whileHover={{ scale: 1.01, backgroundColor: "#17a395" }}
                whileTap={{ scale: 0.98 }}
                onClick={nextStep}
                className="w-full py-4 bg-[#1eb5a6] text-white font-[950] rounded-2xl shadow-xl uppercase text-[17px] tracking-tight shadow-teal-100"
              >
                Continuar
              </motion.button>
            </motion.div>
          ) : step === 38 ? (
            <motion.div
              key="step38"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="w-full pt-16 pb-20 flex flex-col items-center text-center px-4"
            >
              <h2 className="text-[25px] font-[900] text-[#111] mb-2 leading-tight" id="step38-title">
                Você tem algum evento importante chegando?
              </h2>
              <p className="text-[13.5px] text-gray-400 font-medium mb-12 px-2">
                Ter algo para esperar pode ser uma grande motivação para alcançar o seu objetivo!
              </p>

              <div className="w-full space-y-3">
                {[
                  { id: "vacation", title: "Férias", emoji: "✈️" },
                  { id: "wedding", title: "Casamento", emoji: "👰" },
                  { id: "holiday", title: "Feriado", emoji: "🏖️" },
                  { id: "sports", title: "Evento esportivo", emoji: "🏆" },
                  { id: "friends", title: "Encontro de amigos", emoji: "🎂" },
                  { id: "birthday", title: "Aniversário", emoji: "🥳" },
                  { id: "other", title: "Outro", emoji: "🤷" },
                  { id: "none", title: "Não tenho nenhum evento", emoji: "❌" },
                ].map((item) => (
                  <button
                    key={item.id}
                    id={`step38-option-${item.id}`}
                    onClick={() => {
                      setUpcomingEvent(item.id);
                      setTimeout(nextStep, 200);
                    }}
                    className={`w-full bg-white border border-gray-200 rounded-2xl py-4 px-6 flex items-center shadow-xs transition-all active:scale-[0.98] ${upcomingEvent === item.id ? "border-[#1eb5a6] bg-[#f0faf9]" : "hover:border-[#1eb5a6]/30"}`}
                  >
                    <span className="text-2xl mr-4">{item.emoji}</span>
                    <span className="text-[15.5px] font-bold text-gray-700">{item.title}</span>
                  </button>
                ))}
              </div>
            </motion.div>
          ) : step === 39 ? (
            <motion.div
              key="step39"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="w-full pt-16 pb-20 flex flex-col items-center text-center px-4"
            >
              <h2 className="text-[25px] font-[900] text-[#111] mb-6 leading-tight max-w-[340px]" id="step39-title">
                O único plano que você precisa para entrar em forma
              </h2>
              <p className="text-[14px] text-gray-500 font-medium mb-4 px-6 leading-tight">
                De acordo com as informações que você nos forneceu, você pode atingir o seu peso ideal:
              </p>
              
              <div className="mb-8">
                <span className="text-[17px] font-black underline decoration-2 underline-offset-4">{targetWeight} {weightUnit} em 21 dias</span>
              </div>

              {/* Chart Component */}
              <div className="w-full h-[300px] relative mb-12">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart
                    data={[
                      { day: 'Hoje', weight: weight, label: 'Você', color: '#ef4444' },
                      { day: '3d', weight: weight - (weight - targetWeight) * 0.15, color: '#f87171' },
                      { day: '7d', weight: weight - (weight - targetWeight) * 0.35, color: '#fbbf24' },
                      { day: '14d', weight: weight - (weight - targetWeight) * 0.75, color: '#fbbf24' },
                      { day: '18d', weight: weight - (weight - targetWeight) * 0.9, color: '#34d399' },
                      { day: '21d', weight: targetWeight, label: `${targetWeight}${weightUnit}`, color: '#10b981' },
                    ]}
                    margin={{ top: 60, right: 35, left: 35, bottom: 20 }}
                  >
                    <defs>
                      <linearGradient id="colorWeight" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3}/>
                        <stop offset="50%" stopColor="#fbbf24" stopOpacity={0.2}/>
                        <stop offset="95%" stopColor="#10b981" stopOpacity={0.1}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={true} horizontal={false} stroke="#f0f0f0" />
                    <XAxis dataKey="day" hide={true} />
                    <YAxis hide={true} domain={['dataMin - 5', 'dataMax + 5']} />
                    <Area 
                      type="monotone" 
                      dataKey="weight" 
                      stroke="#10b981" 
                      strokeWidth={3}
                      fill="url(#colorWeight)"
                      fillOpacity={1}
                      animationDuration={1500}
                      dot={(props: any) => {
                        const { cx, cy, payload, index } = props;
                        const isMain = index === 0 || index === 5;
                        return (
                          <g key={`dot-${index}`}>
                            {/* Label for first and last point */}
                            {index === 0 && (
                              <foreignObject x={cx - 30} y={cy - 55} width="60" height="40">
                                <div className="flex flex-col items-center">
                                  <div className="bg-white border border-gray-100 rounded-md px-2 py-0.5 shadow-sm text-[10px] font-bold text-gray-500 mb-1">Você</div>
                                </div>
                              </foreignObject>
                            )}
                            {index === 5 && (
                              <foreignObject x={cx - 40} y={cy - 65} width="80" height="50">
                                <div className="flex flex-col items-center">
                                  <div className="bg-[#10b981] rounded-lg px-2.5 py-1.5 shadow-md text-[14px] font-black text-white relative mb-2">
                                    {payload.label}
                                    <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-[#10b981] rotate-45" />
                                  </div>
                                </div>
                              </foreignObject>
                            )}
                            
                            {/* Point circle */}
                            <circle 
                              cx={cx} 
                              cy={cy} 
                              r={isMain ? 6 : 4} 
                              fill={payload.color} 
                              stroke="white" 
                              strokeWidth={isMain ? 3 : 2} 
                              className="shadow-sm"
                            />
                            {isMain && (
                              <circle 
                                cx={cx} 
                                cy={cy} 
                                r={isMain ? 12 : 8} 
                                fill={payload.color} 
                                fillOpacity={0.15} 
                              />
                            )}
                          </g>
                        );
                      }}
                    />
                  </AreaChart>
                </ResponsiveContainer>
                
                {/* Fixed bottom labels */}
                <div className="absolute bottom-4 left-8 right-8 flex justify-between pointer-events-none">
                  <span className="text-[11px] font-bold text-gray-300 uppercase tracking-wider">Hoje</span>
                  <span className="text-[11px] font-bold text-gray-300 uppercase tracking-wider">21d</span>
                </div>
              </div>

              <motion.button
                id="step39-continue-btn"
                whileHover={{ scale: 1.01, backgroundColor: "#17a395" }}
                whileTap={{ scale: 0.98 }}
                onClick={nextStep}
                className="w-full py-4 bg-[#1eb5a6] text-white font-[950] rounded-2xl shadow-xl uppercase text-[17px] tracking-tight shadow-teal-100"
              >
                Continuar
              </motion.button>
            </motion.div>
          ) : step === 40 ? (
            <motion.div
              key="step40"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="w-full pt-16 pb-20 flex flex-col items-center text-center px-4"
            >
              <h1 className="text-[25px] font-[900] text-[#111] mb-12 leading-tight px-4">
                Criando o seu Plano Personalizado de Jejum
              </h1>

              <div className="w-full max-w-[320px] mb-8">
                <div className="flex justify-end mb-2">
                  <span className="text-[14px] font-black text-[#1eb5a6]">{loadingProgress}%</span>
                </div>
                <div className="w-full h-3 bg-gray-100 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: "0%" }}
                    animate={{ width: `${loadingProgress}%` }}
                    className="h-full bg-[#1eb5a6]"
                  />
                </div>
              </div>

              <h2 className="text-[19px] font-[900] text-[#111] mb-2">Preparando...</h2>
              <p className="text-[14px] text-gray-400 font-bold mb-16">
                Estamos preparando o seu plano exclusivo e personalizado..
              </p>

              <div className="w-full border-t border-gray-100 pt-10 px-2">
                <h3 className="text-[22px] font-[900] text-[#111] mb-3 leading-tight">
                  +45 mil pessoas
                </h3>
                <p className="text-[14px] text-gray-500 font-bold mb-10 leading-relaxed px-4">
                  nos escolheram, veja o que eles falaram sobre nós...
                </p>

                <div className="w-full relative overflow-hidden h-[340px] flex items-center justify-center">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={carouselIndex}
                      initial={{ opacity: 0, x: 100 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -100 }}
                      transition={{ duration: 0.5, ease: "easeInOut" }}
                      className="w-full h-full flex items-center justify-center"
                    >
                      <img 
                        src={carouselImages[carouselIndex]} 
                        alt={`Testimonial ${carouselIndex + 1}`} 
                        className="max-w-full max-h-full object-contain"
                        referrerPolicy="no-referrer"
                      />
                    </motion.div>
                  </AnimatePresence>
                </div>

                <div className="flex justify-center gap-2 mt-6">
                  {carouselImages.map((_, i) => (
                    <div 
                      key={i}
                      className={`w-2.5 h-2.5 rounded-full transition-colors duration-300 ${carouselIndex === i ? "bg-[#1eb5a6]" : "bg-gray-200"}`} 
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          ) : step === 41 ? (
            <motion.div
              key="step41"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="w-full pt-16 pb-20 flex flex-col items-center text-center px-4"
            >
              <h2 className="text-[25px] font-[900] text-[#111] mb-6 leading-tight max-w-[340px]" id="step41-title">
                O seu Plano Personalizado de Jejum está pronto!
              </h2>
              <p className="text-[14px] text-gray-500 font-medium mb-4 px-6 leading-tight">
                De acordo com as informações que você nos forneceu, você pode atingir o seu peso ideal:
              </p>
              
              <div className="mb-8">
                <span className="text-[17px] font-black">Você chegará {targetWeight}{weightUnit} em 21 dias</span>
              </div>

              {/* Chart Component */}
              <div className="w-full h-[300px] relative mb-12">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart
                    data={[
                      { day: 'Hoje', weight: weight, label: 'Você', color: '#ef4444' },
                      { day: '3d', weight: weight - (weight - targetWeight) * 0.15, color: '#f87171' },
                      { day: '7d', weight: weight - (weight - targetWeight) * 0.35, color: '#fbbf24' },
                      { day: '14d', weight: weight - (weight - targetWeight) * 0.75, color: '#fbbf24' },
                      { day: '18d', weight: weight - (weight - targetWeight) * 0.9, color: '#34d399' },
                      { day: '21d', weight: targetWeight, label: `${targetWeight}${weightUnit}`, color: '#10b981' },
                    ]}
                    margin={{ top: 60, right: 35, left: 35, bottom: 20 }}
                  >
                    <defs>
                      <linearGradient id="colorWeight41" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3}/>
                        <stop offset="50%" stopColor="#fbbf24" stopOpacity={0.2}/>
                        <stop offset="95%" stopColor="#10b981" stopOpacity={0.1}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={true} horizontal={false} stroke="#f0f0f0" />
                    <XAxis dataKey="day" hide={true} />
                    <YAxis hide={true} domain={['dataMin - 5', 'dataMax + 5']} />
                    <Area 
                      type="monotone" 
                      dataKey="weight" 
                      stroke="#10b981" 
                      strokeWidth={3}
                      fill="url(#colorWeight41)"
                      fillOpacity={1}
                      animationDuration={1500}
                      dot={(props: any) => {
                        const { cx, cy, payload, index } = props;
                        const isMain = index === 0 || index === 5;
                        return (
                          <g key={`dot-41-${index}`}>
                            {index === 0 && (
                              <foreignObject x={cx - 30} y={cy - 55} width="60" height="40">
                                <div className="flex flex-col items-center">
                                  <div className="bg-white border border-gray-100 rounded-md px-2 py-0.5 shadow-sm text-[10px] font-bold text-gray-500 mb-1">Você</div>
                                </div>
                              </foreignObject>
                            )}
                            {index === 5 && (
                              <foreignObject x={cx - 40} y={cy - 65} width="80" height="50">
                                <div className="flex flex-col items-center">
                                  <div className="bg-[#10b981] rounded-lg px-2.5 py-1.5 shadow-md text-[14px] font-black text-white relative mb-2">
                                    {payload.label}
                                    <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-[#10b981] rotate-45" />
                                  </div>
                                </div>
                              </foreignObject>
                            )}
                            
                            <circle 
                              cx={cx} 
                              cy={cy} 
                              r={isMain ? 6 : 4} 
                              fill={payload.color} 
                              stroke="white" 
                              strokeWidth={isMain ? 3 : 2} 
                            />
                            {isMain && (
                              <circle 
                                cx={cx} 
                                cy={cy} 
                                r={isMain ? 12 : 8} 
                                fill={payload.color} 
                                fillOpacity={0.15} 
                              />
                            )}
                          </g>
                        );
                      }}
                    />
                  </AreaChart>
                </ResponsiveContainer>
                
                <div className="absolute bottom-4 left-8 right-8 flex justify-between pointer-events-none">
                  <span className="text-[11px] font-bold text-gray-300 uppercase tracking-wider">Hoje</span>
                  <span className="text-[11px] font-bold text-gray-300 uppercase tracking-wider">21d</span>
                </div>
              </div>

              <motion.button
                id="step41-continue-btn"
                whileHover={{ scale: 1.01, backgroundColor: "#17a395" }}
                whileTap={{ scale: 0.98 }}
                onClick={nextStep}
                className="w-full py-4 bg-[#1eb5a6] text-white font-[950] rounded-2xl shadow-xl uppercase text-[17px] tracking-tight shadow-teal-100"
              >
                Continuar
              </motion.button>
            </motion.div>
          ) : (
            <motion.div
              key="step42"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="w-full pt-16 pb-20 flex flex-col items-center text-center px-0 overflow-x-hidden"
            >
              <div className="px-4 mb-2">
                <h2 className="text-[24px] font-[900] text-[#111] mb-2 leading-tight" id="step42-title">
                  O seu Plano Personalizado de Jejum está pronto!
                </h2>
              </div>

              {/* Character Comparison */}
              <div className="w-full bg-[#f3f1e9] py-10 px-4 flex flex-col items-center mb-8">
                <img 
                  src="https://i.postimg.cc/vHk5DqN4/lg-QYO9L-98482893-d17b-4202-a1dc-c752634fc159.png" 
                  alt="Sua Transformação" 
                  className="w-full max-w-[400px] h-auto mb-10"
                  referrerPolicy="no-referrer"
                />
                
                <div className="w-full max-w-[500px] grid grid-cols-2 gap-8">
                  <div className="space-y-6 text-left">
                    <span className="text-[20px] font-black text-[#111] block mb-4">Hoje</span>
                    <div>
                      <span className="text-[11px] font-bold text-gray-500">Seu Nível de gordura</span>
                      <div className="text-[10px] text-gray-400 font-bold mb-1">Alto</div>
                      <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          whileInView={{ width: "85%" }}
                          transition={{ duration: 1.5, ease: "easeOut" }}
                          viewport={{ once: true }}
                          className="h-full bg-red-400 rounded-full" 
                        />
                      </div>
                    </div>
                    <div>
                      <span className="text-[11px] font-bold text-gray-500">Seu Nível de energia</span>
                      <div className="text-[10px] text-gray-400 font-bold mb-1">Baixo</div>
                      <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          whileInView={{ width: "25%" }}
                          transition={{ duration: 1.5, ease: "easeOut", delay: 0.2 }}
                          viewport={{ once: true }}
                          className="h-full bg-red-400 rounded-full" 
                        />
                      </div>
                    </div>
                    <div>
                      <span className="text-[11px] font-bold text-gray-500">Seu Metabolismo</span>
                      <div className="text-[10px] text-gray-400 font-bold mb-1">Baixo</div>
                      <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          whileInView={{ width: "30%" }}
                          transition={{ duration: 1.5, ease: "easeOut", delay: 0.4 }}
                          viewport={{ once: true }}
                          className="h-full bg-red-400 rounded-full" 
                        />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-6 text-left">
                    <span className="text-[20px] font-black text-[#111] block mb-4">Em 21 dias</span>
                    <div>
                      <span className="text-[11px] font-bold text-gray-500">Seu Nível de gordura</span>
                      <div className="text-[10px] text-gray-400 font-bold mb-1">Baixo</div>
                      <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          whileInView={{ width: "15%" }}
                          transition={{ duration: 1.5, ease: "easeOut" }}
                          viewport={{ once: true }}
                          className="h-full bg-[#1eb5a6] rounded-full" 
                        />
                      </div>
                    </div>
                    <div>
                      <span className="text-[11px] font-bold text-gray-500">Seu Nível de energia</span>
                      <div className="text-[10px] text-gray-400 font-bold mb-1">Alto</div>
                      <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          whileInView={{ width: "80%" }}
                          transition={{ duration: 1.5, ease: "easeOut", delay: 0.2 }}
                          viewport={{ once: true }}
                          className="h-full bg-[#1eb5a6] rounded-full" 
                        />
                      </div>
                    </div>
                    <div>
                      <span className="text-[11px] font-bold text-gray-500">Seu Metabolismo</span>
                      <div className="text-[10px] text-gray-400 font-bold mb-1">Alto</div>
                      <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          whileInView={{ width: "75%" }}
                          transition={{ duration: 1.5, ease: "easeOut", delay: 0.4 }}
                          viewport={{ once: true }}
                          className="h-full bg-[#1eb5a6] rounded-full" 
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Explanation Box */}
              <div className="px-4 mb-16">
                <div className="bg-[#e0f7f3] p-8 rounded-[32px] text-center">
                  <h3 className="text-[20px] font-black text-[#111] mb-4">Como funciona o Plano?</h3>
                  <p className="text-[13px] text-[#2c7a71] font-bold leading-relaxed">
                    Com base nas suas informações pessoais e objetivos, criamos um plano de jejum 100% personalizado para você. Nossa abordagem estratégica foi feita para que você consiga potencializar sua perda de peso em 21 dias, respeitando seu estilo de vida, sua rotina e o que você gosta de comer.
                  </p>
                </div>
              </div>

              <h3 className="text-[26px] font-black text-[#111] mb-8">Seu plano inclui:</h3>

              {/* Feature Cards */}
              <div className="w-full px-4 space-y-4 mb-20 text-center flex flex-col items-center">
                {[
                  { title: "Como fazer o Jejum do Jeito Certo", desc: "Baseado nas pesquisas mais recentes de universidades famosas como Havard, desenvolvemos o Protocolo Seca Jejum, a forma mais eficaz e segura de fazer o Jejum intermitente para perder peso sem que você perca músculos ou sinta muita fome." },
                  { title: "Potencialize a Queima de Gordura", desc: "Saiba exatamente o que comer para acelerar a queima de gordura e te manter com saciedade por mais tempo." },
                  { title: "Como Parecer outra Pessoa na Frente do Espelho em 7 Dias", desc: "Aprenda o jeito mais fácil de desinchar e ver grandes resultados no espelho em menos de 7 dias." },
                  { title: "Protocolo Anti-Efeito Sanfona", desc: "Descubra como manter o peso perdido e nunca mais voltar a engordar, mesmo depois de atingir seu objetivo." },
                  { title: "Como acelerar o seu metabolismo e perder peso sem fazer nada", desc: "Aprenda as principais estratégias para acelerar o seu metabolismo e queimar gordura mesmo que você não faça nada." },
                  { title: "Definição de metas diárias", desc: "Como definir metas diárias para você se manter no caminho certo" },
                  { title: "Protocolo Anti-procrastinação", desc: "Descubra o segredo dos maiores líderes para se manter sempre motivado" },
                  { title: "Planilha de acompanhamento", desc: "Saiba exatamente quanto você está evoluindo" },
                ].map((feature, i) => (
                  <div key={i} className="w-full max-w-[360px] bg-white border border-gray-100 rounded-3xl p-8 shadow-xs">
                     <div className="flex justify-center mb-6">
                        {i === 0 && <span className="text-4xl opacity-40">🍽️</span>}
                        {i === 1 && <span className="text-4xl">🔥</span>}
                        {i === 2 && <span className="text-4xl">🪞</span>}
                        {i === 3 && <span className="text-4xl text-pink-400">🪗</span>}
                        {i === 4 && <span className="text-4xl text-orange-400">⚡</span>}
                        {i === 5 && <span className="text-4xl text-pink-400">🎯</span>}
                        {i === 6 && <span className="text-4xl text-yellow-500">⏳</span>}
                        {i === 7 && <span className="text-4xl text-gray-300">📝</span>}
                     </div>
                     <h4 className="text-[17px] font-black text-[#111] mb-4 leading-tight">{feature.title}</h4>
                     <p className="text-[13px] text-gray-500 font-bold leading-relaxed">{feature.desc}</p>
                  </div>
                ))}
              </div>

              {/* Pricing Section */}
              <div className="w-full px-4 mb-20 flex flex-col items-center">
                <p className="text-[14px] font-black text-gray-500 mb-4">De R$ 197,90 por apenas 👇</p>
                <div className="w-full max-w-[400px] bg-white border-2 border-[#1eb5a6] rounded-[32px] overflow-hidden shadow-xl">
                  <div className="bg-[#1eb5a6] py-2 px-4 flex justify-between items-center text-white text-[12px] font-black">
                     <span>Plano de Jejum Personalizado</span>
                     <span className="flex items-center gap-1 opacity-80">De R$ 197,90 por apenas 👇</span>
                  </div>
                  <div className="p-8 flex justify-between items-center">
                    <div className="text-left">
                       <h5 className="text-[18px] font-black text-[#111]">Plano de Jejum Personalizado</h5>
                    </div>
                    <div className="text-right flex flex-col items-end">
                       <span className="text-[10px] text-gray-400 font-bold">6x de</span>
                       <div className="flex items-baseline gap-1 text-[#111]">
                         <span className="text-[16px] font-black">R$</span>
                         <span className="text-[32px] font-black leading-none">5,32</span>
                       </div>
                       <span className="text-[11px] text-gray-400 font-bold">Ou R$ 27,00 à vista</span>
                    </div>
                  </div>
                </div>

                <div className="mt-8 bg-red-50 text-red-500 py-3 px-8 rounded-2xl text-[14px] font-black border border-red-100 mb-6">
                  Seu plano personalizado está reservado por: {formatTime(timeLeft)}
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => window.location.href = "https://pay.cakto.com.br/maepwvz_868183"}
                  className="w-full max-w-[400px] py-4 bg-[#1eb5a6] text-white font-black rounded-2xl shadow-xl uppercase text-[17px] tracking-tight mb-4"
                >
                  RECEBER O MEU PLANO
                </motion.button>

                <div className="flex justify-center items-center gap-4 py-2 opacity-60">
                   <div className="flex items-center gap-1 text-[10px] font-black text-gray-500">
                     <span className="w-4 h-4 border-2 border-gray-400 rounded-full flex items-center justify-center text-[8px]">✓</span> 
                     COMPRA SEGURA
                   </div>
                   <div className="flex items-center gap-1 text-[10px] font-black text-gray-500">
                     <span className="w-4 h-4 border-2 border-gray-400 rounded-full flex items-center justify-center text-[8px]">✓</span> 
                     SATISFAÇÃO GARANTIDA
                   </div>
                   <div className="flex items-center gap-1 text-[10px] font-black text-gray-500">
                     <span className="w-4 h-4 border-2 border-gray-400 rounded-full flex items-center justify-center text-[8px]">✓</span> 
                     PRIVACIDADE PROTEGIDA
                   </div>
                </div>
              </div>

              {/* Result Grid */}
              <div className="w-full px-4 mb-20 text-center">
                 <h3 className="text-[22px] font-black text-[#111] mb-10 leading-tight">Veja mudanças visíveis após uma semana</h3>
                 <div className="flex flex-col gap-4">
                    {[
                      "https://i.postimg.cc/cHCJRZKM/lg-Df-Ly-C-lg-2vkzd-istockphoto-514646528-612x612-1.jpg",
                      "https://i.postimg.cc/Qx1c9kGS/lg-xjuu7-katie-wls-5-10-before-after-1506733533.jpg",
                      "https://i.postimg.cc/SKN9vB2q/lg-I8QVW-vmxuc-lg-3hnai-6.jpg",
                      "https://i.postimg.cc/ZRXy00fW/lg-V7ip-L-2sah6wl3g.png",
                      "https://i.postimg.cc/zfcyPVYy/lg-9KZ6N-texto-do-seu-paragrafo-49.png"
                    ].map((url, i) => (
                      <img 
                        key={i} 
                        src={url} 
                        alt={`Resultado ${i + 1}`} 
                        className="w-full rounded-2xl shadow-sm" 
                        referrerPolicy="no-referrer" 
                      />
                    ))}
                 </div>
              </div>

              {/* More Testimonials - Replaced with images as requested */}
              <div className="w-full px-4 mb-20 text-center">
                 <h3 className="text-[22px] font-black text-[#111] mb-10 leading-tight">Veja as histórias de sucesso dos nossos alunos</h3>
                 <div className="flex flex-col gap-4">
                    {[
                      "https://i.postimg.cc/yx2vTVvy/lg-ZPcra-sgna1-depoimento3-sj-1.png",
                      "https://i.postimg.cc/HWNZm2db/lg-Wrp0q-sdp3.png",
                      "https://i.postimg.cc/4yhV1pKv/lg-JLlu9-sdp1.png",
                      "https://i.postimg.cc/pTmqgh91/lg-WVIRY-sdp2-(1).png"
                    ].map((url, i) => (
                      <img 
                        key={i} 
                        src={url} 
                        alt={`Depoimento ${i + 1}`} 
                        className="w-full rounded-2xl shadow-sm" 
                        referrerPolicy="no-referrer" 
                      />
                    ))}
                 </div>
              </div>

              {/* pricing section repeated as requested */}
              <div className="w-full px-4 mb-20 flex flex-col items-center">
                <p className="text-[14px] font-black text-gray-500 mb-4">De R$ 197,90 por apenas 👇</p>
                <div className="w-full max-w-[400px] bg-white border-2 border-[#1eb5a6] rounded-[32px] overflow-hidden shadow-xl">
                  <div className="bg-[#1eb5a6] py-2 px-4 flex justify-between items-center text-white text-[12px] font-black">
                     <span>Plano de Jejum Personalizado</span>
                     <span className="flex items-center gap-1 opacity-80">De R$ 197,90 por apenas 👇</span>
                  </div>
                  <div className="p-8 flex justify-between items-center">
                    <div className="text-left">
                       <h5 className="text-[18px] font-black text-[#111]">Plano de Jejum Personalizado</h5>
                    </div>
                    <div className="text-right flex flex-col items-end">
                       <span className="text-[10px] text-gray-400 font-bold">6x de</span>
                       <div className="flex items-baseline gap-1 text-[#111]">
                         <span className="text-[16px] font-black">R$</span>
                         <span className="text-[32px] font-black leading-none">5,32</span>
                       </div>
                       <span className="text-[11px] text-gray-400 font-bold">Ou R$ 27,00 à vista</span>
                    </div>
                  </div>
                </div>

                <div className="mt-8 bg-red-50 text-red-500 py-3 px-8 rounded-2xl text-[14px] font-black border border-red-100 mb-6">
                  Seu plano personalizado está reservado por: {formatTime(timeLeft)}
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => window.location.href = "https://pay.cakto.com.br/maepwvz_868183"}
                  className="w-full max-w-[400px] py-4 bg-[#1eb5a6] text-white font-black rounded-2xl shadow-xl uppercase text-[17px] tracking-tight mb-4"
                >
                  RECEBER O MEU PLANO
                </motion.button>
              </div>

              {/* Money Back Guarantee */}
              <div className="px-4 mb-20 text-center flex flex-col items-center">
                 <img 
                   src="https://i.postimg.cc/VLkd1qsr/sm-m-ZRc-M-garantia-30-dias-septima-nuber-1.png" 
                   alt="Garantia 30 Dias" 
                   className="w-40 h-40 mb-8 object-contain"
                   referrerPolicy="no-referrer"
                 />

                 <h3 className="text-[20px] font-black text-[#111] mb-4 leading-tight">Garantia de reembolso</h3>
                 <p className="text-[13.5px] text-gray-500 font-bold leading-relaxed mb-6">
                   A compra deste material é totalmente sem risco para você. Se ele não atender às suas expectativas nos primeiros 30 dias após a compra, nós reembolsaremos todo o valor que você pagou, sem fazer perguntas. Basta enviar um e-mail para o suporte em <span className="text-[#1eb5a6]">cetoturboseca@gmail.com</span>
                 </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
