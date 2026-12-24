"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";

export type AnimatedHeroProps = {
	imageSrc: string;
	imageAlt: string;
};

export const AnimatedHero = ({ imageSrc, imageAlt }: AnimatedHeroProps) => {
	const prefersReducedMotion = useReducedMotion();

	return (
		<div className="w-full h-full relative">
			<motion.div
				initial={{ opacity: 0 }}
				animate={{
					opacity: 1,
					transition: { delay: 0.5, duration: 0.4, ease: "easeIn" },
				}}
			>
				<motion.div
					initial={{ opacity: 0 }}
					animate={{
						opacity: 1,
						transition: { delay: 0.5, duration: 0.4, ease: "easeInOut" },
					}}
					className="absolute w-[298px] h-[298px] md:w-[398px] md:h-[398px] 2xl:w-[498px] 2xl:h-[498px]"
				>
					<Image
						priority
						quality={100}
						fill
						className="object-contain"
						alt={imageAlt}
						src={imageSrc}
						sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
					/>
				</motion.div>

				<motion.svg
					aria-hidden="true"
					focusable="false"
					className="w-[302px] h-[302px] md:w-[402px] md:h-[402px] 2xl:w-[502px] 2xl:h-[502px]"
					fill="transparent"
					viewBox="0 0 504 504"
					xmlns="http://www.w3.org/2000/svg"
				>
					<motion.circle
						cx="253"
						cy="253"
						r="250"
						stroke="var(--primary)"
						strokeWidth="2"
						strokeLinecap="round"
						strokeLinejoin="round"
						initial={{ strokeDasharray: "24 10 0 0" }}
						animate={
							prefersReducedMotion
								? undefined
								: {
										strokeDasharray: [
											"15 128 25 25",
											"16 25 92 72",
											"4 250 22 22",
										],
										rotate: [120, 360],
									}
						}
						transition={
							prefersReducedMotion
								? undefined
								: {
										duration: 20,
										repeat: Number.POSITIVE_INFINITY,
										repeatType: "reverse",
									}
						}
					/>
				</motion.svg>
			</motion.div>
		</div>
	);
};
