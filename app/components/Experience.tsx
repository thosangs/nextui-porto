import { experienceType } from "../types";

export const Experience = ({ career, years, description, location, company }: experienceType) => (
	<div className="relative flex flex-col gap-1">
		<div className="flex flex-wrap items-baseline justify-between gap-x-4">
			<h2 className="text-xl font-bold normal-case tracking-normal">{career}</h2>
			<span className="font-mono text-xs text-gray-400">{years}</span>
		</div>
		<p className="font-mono text-xs text-toska uppercase tracking-wide">
			{company} · {location}
		</p>
		<p className="text-gray-300 mt-1">{description}</p>
	</div>
);
