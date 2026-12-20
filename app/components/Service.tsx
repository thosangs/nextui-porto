import { serviceType } from "../types";

export const Service = ({ service, description }: serviceType) => (
	<div>
		<h3 className="text-lg font-bold">{service}</h3>
		<p className="text-gray-400">{description}</p>
	</div>
);
