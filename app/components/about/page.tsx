"use client";
import Image from "next/image";
import Link from "next/link";

import { Avatar } from "@nextui-org/avatar";
import { Button } from "@nextui-org/button";
import { Card, CardBody } from "@nextui-org/card";
import { Tooltip } from "@nextui-org/tooltip";

import { Service } from "../Service";
import { iconType, serviceType } from "@/app/types";
import { serviceList, techonologyIconList, whoAmIData } from "@/app/utils";
import IconComponent from "../ui/IconComponent";

const { fullName, profession, headline, pitch, companies } = whoAmIData;

export default function About() {
	return (
		<div className="reveal grid grid-cols-1 lg:grid-cols-3 lg:[grid-template-rows:repeat(4,minmax(100px,auto))] gap-5">
			<Card className="lg:row-start-2 lg:row-span-2 lg:col-start-2">
				<CardBody className="flex-col items-center justify-center gap-2">
					<Avatar
						name="TS"
						src="/images/cutoff.jpg"
						className="w-24 h-24 text-large brightness-90"
					/>
					<h1 className="text-4xl font-bold text-center">{fullName}</h1>
				</CardBody>
			</Card>

			<Card className="bg-blue lg:row-start-2 lg:col-start-1">
				<CardBody className="justify-center items-center">
					<h2 className="text-2xl lg:text-3xl font-bold text-center">{profession}</h2>
				</CardBody>
			</Card>

			<Card className="lg:row-start-1 lg:col-start-1 lg:col-span-2">
				<CardBody className="gap-4 p-6 justify-center">
					<p className="text-3xl sm:text-4xl font-bold leading-tight">{headline}</p>
					<p className="text-lg text-gray-300">{pitch}</p>
					<div className="flex flex-wrap gap-3 pt-1">
						<Button
							as={Link}
							href="/projects"
							radius="none"
							className="bg-toska text-black font-bold"
						>
							See projects →
						</Button>
						<Button
							as={Link}
							href="/contact"
							radius="none"
							variant="bordered"
							className="border-2 border-white font-bold"
						>
							Get in touch
						</Button>
					</div>
				</CardBody>
			</Card>

			<Card className="bg-blue lg:row-start-3 lg:col-start-3">
				<CardBody className="justify-center gap-2 p-6">
					<p className="font-mono text-xs uppercase tracking-wide">Worked at</p>
					<ul className="flex flex-wrap gap-x-4 gap-y-1 text-2xl font-bold">
						{companies.map((company) => (
							<li key={company}>{company}</li>
						))}
					</ul>
				</CardBody>
			</Card>

			<Card className="relative lg:row-start-4 lg:col-start-2 lg:col-span-2">
				<svg
					xmlns="http://www.w3.org/2000/svg"
					className="hidden lg:block absolute top-0 -right-7"
					width="200"
					height="200"
					viewBox="0 0 24 24"
					strokeWidth="2"
					stroke="#232323"
					fill="none"
					strokeLinecap="round"
					strokeLinejoin="round"
					aria-hidden="true"
				>
					<path stroke="none" d="M0 0h24v24H0z" fill="none"></path>
					<path d="M7 7v-1a2 2 0 0 1 2 -2h6a2 2 0 0 1 2 2v1"></path>
					<rect x="3" y="7" width="18" height="13" rx="2"></rect>
					<line x1="16" y1="3" x2="16" y2="7"></line>
					<line x1="8" y1="3" x2="8" y2="7"></line>
					<line x1="12" y1="10" x2="12" y2="14"></line>
				</svg>
				<CardBody className="gap-4 p-6">
					<h2 className="text-3xl font-bold">Services</h2>
					<div className="grid sm:grid-cols-2 gap-x-8 gap-y-4">
						{serviceList.map((serviceItem: serviceType) => (
							<Service
								key={`service-item-${serviceItem.service}`}
								service={serviceItem.service}
								description={serviceItem.description}
							/>
						))}
					</div>
				</CardBody>
			</Card>

			<Card className="lg:row-start-3 lg:row-span-2 lg:col-start-1">
				<CardBody className="gap-4 p-6">
					<h2 className="text-3xl font-bold">Tech Stacks</h2>
					<div className="flex flex-wrap justify-center gap-x-10 gap-y-6">
						{techonologyIconList.map(({ name, icon }: iconType) => (
							<Tooltip key={`technology-item-${name}`} content={name}>
								<IconComponent icon={icon} />
							</Tooltip>
						))}
					</div>
				</CardBody>
			</Card>

			{/* real work, not stock */}
			<div className="hidden lg:block lg:row-start-1 lg:row-span-2 lg:col-start-3 lg:h-[350px] relative border-2 border-white overflow-hidden">
				<Image
					src="/images/secengmon.webp"
					priority={true}
					alt="Asset Monitor, a real-time market dashboard I built"
					fill
					style={{ width: "100%", height: "100%", objectFit: "cover" }}
				/>
			</div>
		</div>
	);
}
