import { Card, CardBody } from "@nextui-org/card";
import { Experience } from "@/app/components/Experience";
import { experienceType } from "@/app/types";
import { experienceList } from "@/app/utils";

export default function Work() {
	return (
		<section className="flex flex-col gap-12">
			<h1 className="reveal text-4xl sm:text-5xl font-bold">Work</h1>
			<div className="flex flex-col gap-5">
				{experienceList.map((experience: experienceType) => (
					<Card
						className="reveal"
						key={`experience-item-${experience.career}-${experience.company}`}
					>
						{experience.svg}
						<CardBody className="p-6">
							<Experience {...experience} />
						</CardBody>
					</Card>
				))}
			</div>
		</section>
	);
}
