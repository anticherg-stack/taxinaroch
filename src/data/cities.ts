export interface City {
	name: string;
	from: string;
	to: string;
	in: string;
	type: "city" | "airport" | "station";
}

export const cities = {
	naroch: {
		name: "Нарочь",
		from: "Нарочи",
		to: "Нарочь",
		in: "Нарочи",
		type: "city",
	},

	minsk: {
		name: "Минск",
		from: "Минска",
		to: "Минск",
		in: "Минске",
		type: "city",
	},

	aeroport: {
		name: "Национальный аэропорт Минск",
		from: "Национального аэропорта Минск",
		to: "Национальный аэропорт Минск",
		in: "Национальном аэропорту Минск",
		type: "airport",
	},

	vokzal: {
		name: "Минский железнодорожный вокзал",
		from: "Минского железнодорожного вокзала",
		to: "Минский железнодорожный вокзал",
		in: "Минском железнодорожном вокзале",
		type: "station",
	},

	molodechno: {
		name: "Молодечно",
		from: "Молодечно",
		to: "Молодечно",
		in: "Молодечно",
		type: "city",
	},

	miadel: {
		name: "Мядель",
		from: "Мяделя",
		to: "Мядель",
		in: "Мяделе",
		type: "city",
	},

	postavy: {
		name: "Поставы",
		from: "Постав",
		to: "Поставы",
		in: "Поставе",
		type: "city",
	},

	vileyka: {
		name: "Вилейка",
		from: "Вилейки",
		to: "Вилейку",
		in: "Вилейке",
		type: "city",
	},
} satisfies Record<string, City>;
