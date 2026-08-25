import { createRoute } from "./routeTemplates";
import { cities } from "./cities";

export const routePages = [
	createRoute({
		slug: "taxi-naroch-aeroport",
		from: cities.naroch,
		to: cities.aeroport,
		price: "от 220 BYN",
		type: "airport",
	}),

	createRoute({
		slug: "taxi-aeroport-naroch",
		from: cities.aeroport,
		to: cities.naroch,
		price: "от 220 BYN",
		type: "airport",
	}),

	createRoute({
		slug: "taxi-naroch-vokzal",
		from: cities.naroch,
		to: cities.vokzal,
		price: "от 180 BYN",
		type: "station",
	}),

	createRoute({
		slug: "taxi-vokzal-naroch",
		from: cities.vokzal,
		to: cities.naroch,
		price: "от 180 BYN",
		type: "station",
	}),

	createRoute({
		slug: "taxi-naroch-minsk",
		from: cities.naroch,
		to: cities.minsk,
		price: "от 150 BYN",
	}),

	createRoute({
		slug: "taxi-minsk-naroch",
		from: cities.minsk,
		to: cities.naroch,
		price: "от 220 BYN",
	}),

	createRoute({
		slug: "taxi-naroch-molodechno",
		from: cities.naroch,
		to: cities.molodechno,
		price: "от 100 BYN",
	}),

	createRoute({
		slug: "taxi-molodechno-naroch",
		from: cities.molodechno,
		to: cities.naroch,
		price: "от 100 BYN",
	}),

	createRoute({
		slug: "taxi-naroch-miadel",
		from: cities.naroch,
		to: cities.miadel,
		price: "от 50 BYN",
		type: "local",
	}),

	createRoute({
		slug: "taxi-miadel-naroch",
		from: cities.miadel,
		to: cities.naroch,
		price: "от 50 BYN",
		type: "local",
	}),

	createRoute({
		slug: "taxi-naroch-postavy",
		from: cities.naroch,
		to: cities.postavy,
		price: "от 100 BYN",
	}),

	createRoute({
		slug: "taxi-postavy-naroch",
		from: cities.postavy,
		to: cities.naroch,
		price: "от 100 BYN",
	}),

	createRoute({
		slug: "taxi-naroch-vileyka",
		from: cities.naroch,
		to: cities.vileyka,
		price: "от 80 BYN",
	}),

	createRoute({
		slug: "taxi-vileyka-naroch",
		from: cities.vileyka,
		to: cities.naroch,
		price: "от 80 BYN",
	}),
];
