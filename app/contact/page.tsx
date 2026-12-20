"use client";
import Link from "next/link";

import { Card, CardBody } from "@nextui-org/card";

import { contactData } from "@/app/utils";
import { Form } from "../components/Form";
import { GithubSVG, InstagramSVG, LinkedInSVG } from "../components/ui/icons/";

const SocialCard = ({
	href,
	label,
	className = "",
	children,
}: {
	href: string;
	label: string;
	className?: string;
	children: React.ReactNode;
}) => (
	<Card isHoverable className={className}>
		<Link
			href={href}
			rel="noopener noreferrer"
			target="_blank"
			aria-label={label}
			className="min-h-full flex"
		>
			<CardBody className="flex flex-col justify-center items-center gap-2 py-8">
				{children}
			</CardBody>
		</Link>
	</Card>
);

export default function Contact() {
	const { github, linkedIn, instagram } = contactData;

	return (
		<section className="flex flex-col gap-12 max-w-4xl mx-auto">
			<h1 className="reveal text-4xl sm:text-5xl font-bold">Got a data or web problem?</h1>

			<div className="reveal grid lg:grid-cols-5 gap-5">
				<Card className="lg:col-span-3">
					<CardBody className="p-6">
						<Form />
					</CardBody>
				</Card>

				<div className="lg:col-span-2 grid grid-cols-2 gap-5">
					<SocialCard href={linkedIn} label="LinkedIn" className="col-span-2">
						<LinkedInSVG />
						<p className="text-2xl font-bold">LinkedIn</p>
						<p className="text-gray-400 text-center">Need it fast? DM me.</p>
					</SocialCard>
					<SocialCard href={github} label="GitHub">
						<GithubSVG />
					</SocialCard>
					<SocialCard href={instagram} label="Instagram">
						<InstagramSVG />
					</SocialCard>
				</div>
			</div>
		</section>
	);
}
