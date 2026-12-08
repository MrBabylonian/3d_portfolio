import ibmIcon from "../assets/icons/experiences/ibm.svg";
import scaleAiIcon from "../assets/icons/experiences/scale.jpg";

export const experiences = [
	{
		title: "Principal AI/ML Engineer",
		company_name: "IBM",
		icon: ibmIcon,
		iconBg: "#FFFFFF",
		bottomColor: "#1765d1",
		date: "January 2024 - Present",
		details: [
			"Lead a squad of 5 for the Trenitalia AI ecosystem (20M+ annual passengers, three countries); own the account's modelling and agent standards.",
			"Shipped a multi-agent autonomous QA system on the Google Agent Development Kit: 95% of regression tests automated, manual QA effort down ~90%, release cycles 60% shorter.",
			"Built the account's agent platform on LangGraph: tool use over model services, per-step tracing, human approval on irreversible actions, and a 240-task evaluation suite (success rate 0.71 → 0.89 in a year).",
			"Shipped a retrieval-augmented assistant over 40k pages of maintenance and regulatory documents: answer accuracy 0.91, hallucination rate under 2%, tracked per release.",
			"Built delay and demand forecasting for 1,900 daily series: probabilistic hierarchical forecasts, 31% lower mean absolute scaled error than the incumbent; now feeds crew and rolling-stock planning.",
			"Replaced before-and-after reporting on timetable changes with difference-in-differences and synthetic-control estimates; two planned changes reversed on the evidence, an estimated €2.4M saved.",
			"Serves every model and agent behind a Rust (Axum) front with Python workers on a PostgreSQL job queue and Kafka; architected the company-wide Rust authentication standard (15k lines of legacy removed, security surface down 30%).",
		],
	},
	{
		title: "Senior ML Engineer, RLHF",
		company_name: "Scale AI",
		icon: scaleAiIcon,
		iconBg: "#FFFFFF",
		bottomColor: "#1765d1",
		date: "March 2020 - January 2024",
		details: [
			"Built RLHF pipelines for code generation at tier-1 labs: preference collection, reward-model training and the evaluation framework behind them; reward-model agreement with held-out human preferences raised from 0.68 to 0.79 over two years.",
			"Designed the annotation-quality protocol: inter-annotator agreement (Krippendorff's alpha ≥ 0.75 before a batch ships), power analysis for pairwise comparisons, calibrated gold sets; label disputes down 40%.",
			"Ran the A/B evaluations that decided which fine-tuned checkpoints shipped: pairwise human preference with confidence intervals, sequential testing, and a written decision record per release.",
			"Engineered event-driven microservices (Java, Python) that processed training sets at 99.9% uptime during peak training, with React dashboards for live monitoring.",
		],
	},
];
