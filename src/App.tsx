import { useActionState } from "react";
import { PulseLoader } from "react-spinners";

import Logo from "./assets/gas_pump.png";

type CalcFormPros = {
	success: boolean;
	message: string;
	payload: {
		gas: number;
		ethanol: number;
		gasFormatted: string;
		ethanolFormatted: string;
	};
};

const initialValue: CalcFormPros = {
	success: false,
	message: "",
	payload: {
		gas: 0,
		ethanol: 0,
		gasFormatted: "",
		ethanolFormatted: "",
	},
};

function formatToMoney(value: number) {
	const fixedValue = value.toLocaleString("en-US", {
		style: "currency",
		currency: "USD",
	});
	return fixedValue;
}

function App() {
	async function formCalcAction(
		_prevState: CalcFormPros,
		formData: FormData,
	): Promise<CalcFormPros> {
		const ethanolPrice = Number(formData.get("ethanol"));
		const gasPrice = Number(formData.get("gas"));

		const calc = ethanolPrice / gasPrice;
		await new Promise((resolve) => setTimeout(resolve, 1000));

		const message = calc <= 0.7 ? "Buy ethanol!" : "Buy Gas!";

		return {
			message,
			success: true,
			payload: {
				gas: gasPrice,
				ethanol: ethanolPrice,
				gasFormatted: formatToMoney(gasPrice),
				ethanolFormatted: formatToMoney(ethanolPrice),
			},
		};
	}

	const [state, formAction, isPending] = useActionState(
		formCalcAction,
		initialValue,
	);

	return (
		<main className="max-w-180 flex flex-col justify-center items-center py-0 px-3.5">
			<img src={Logo} alt="gas pump logo" className="max-w-56.75" />
			<h1 className="text-white text-center my-6 text-3xl">
				What`s the best option?
			</h1>

			<form action={formAction} className="w-full">
				<label htmlFor="ethanol" className="white-text text-xl text-white">
					Ethanol (price per liter)
				</label>
				<input
					type="number"
					name="ethanol"
					id="ethanol"
					className="w-full h-12 border-0 text-xl px-3.5 mb-4 mt-2 bg-white"
					placeholder="Type in the ethanol price"
					min="1"
					step="0.01"
					required
					defaultValue={state.payload.ethanol}
				/>

				<label htmlFor="gas" className="white-text text-xl text-white">
					Gas (price per liter)
				</label>
				<input
					type="number"
					name="gas"
					id="gas"
					className="w-full h-12 border-0 text-xl px-3.5 mb-4 mt-2 bg-white"
					placeholder="Type in the gas price"
					min="1"
					step="0.01"
					required
					defaultValue={state.payload.gas}
				/>

				{isPending ? (
					<div className="flex justify-center items-center">
						<PulseLoader loading={true} color="#FFF" />
					</div>
				) : (
					<input
						type="submit"
						className="w-full h-12 bg-blue-400 border-0 rounded-md text-white text-xl font-bold"
						value="Calculate"
					/>
				)}
			</form>

			{state.success && (
				<section className="bg-green-400 w-full max-w-105 py-5 px-7 rounded-sm flex flex-col my-6 mx-0 hover:scale-[1.1] transition">
					<h2 className="font-bold text-2xl text-white mb-4">
						{state.message}
					</h2>
					<span className="text-white mb-2">
						Ethanol price: {state.payload.ethanolFormatted}
					</span>
					<span className="text-white mb-2">
						Gas price: {state.payload.gasFormatted}
					</span>
				</section>
			)}
		</main>
	);
}

export default App;
