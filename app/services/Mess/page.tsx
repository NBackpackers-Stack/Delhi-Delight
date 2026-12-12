import Image from "next/image";
import Link from "next/link";

const mealServices = ["Breakfast", "Lunch", "Evening snacks and beverages", "Dinner"];

const planningTopics = [
    {
        title: "Menu planning and meal timings",
        description: "Share your meal schedule, menu rotation, dietary requirements and academic calendar. Agree with the hostel team on how menu changes will be reviewed.",
    },
    {
        title: "Kitchen and staffing responsibilities",
        description: "Tell us what your campus provides, including the kitchen, equipment and dining hall. Review who will handle food preparation, serving, cleaning and staffing for each shift.",
    },
    {
        title: "Food safety and feedback",
        description: "Share your hygiene checklist, food safety documentation requirements and inspection schedule. Agree on a contact for the warden or mess committee to raise service issues.",
    },
];

const questions = [
    {
        question: "Can we request different meals on weekends or during holidays?",
        answer: "Include term dates, weekend occupancy and holiday schedules in your enquiry. We can discuss a meal plan based on the number of residents and the facilities at your hostel.",
    },
    {
        question: "Can our mess committee review the menu before service starts?",
        answer: "Include the committee’s menu requirements and dietary needs in the proposal brief. Discuss who approves menus and how changes will be handled during the term.",
    },
    {
        question: "What should we include in a tender enquiry?",
        answer: "Share the college name, campus location, estimated resident count, meals per day, intended start date and the scope your institution expects the operator to cover.",
    },
];

export default function MessServicesPage() {
    return (
        <main className="bg-white px-6 pb-20 pt-28 text-[#1e1b4b] sm:pt-36">
            <div className="mx-auto max-w-6xl space-y-16 lg:space-y-24">
                <section className="grid items-center gap-10 lg:grid-cols-2">
                    <div>
                        <h1 className="max-w-2xl text-4xl font-black leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                            College Hostel Mess Management in Delhi NCR
                        </h1>
                        <p className="mt-5 max-w-xl text-lg leading-relaxed">
                            Delhi Delight provides recurring meal service for college and university hostels. We work with hostel administrators,
                            wardens and procurement teams to plan the meals, timings and kitchen responsibilities for each campus.
                        </p>
                        <Link
                            href="/contact"
                            className="mt-7 inline-flex rounded-full border-2 border-[#1e1b4b] bg-[#4ACF50] px-6 py-3 font-black shadow-[4px_4px_0px_0px_#1e1b4b] hover:bg-[#3eb544] focus-visible:outline-2 focus-visible:outline-offset-4"
                        >
                            Request a Mess Proposal
                        </Link>
                    </div>
                    <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] border-4 border-[#1e1b4b] shadow-[8px_8px_0px_0px_#FF9800]">
                        <Image
                            src="/Hostel_mess.png"
                            alt="Chef preparing a meal in a kitchen"
                            fill
                            sizes="(min-width: 1024px) 50vw, 100vw"
                            className="object-cover"
                        />
                    </div>
                </section>

                <section aria-labelledby="meal-service-heading">
                    <h2 id="meal-service-heading" className="text-3xl font-black tracking-tight sm:text-4xl">
                        Daily meal service for hostel residents
                    </h2>
                    <p className="mt-3 max-w-3xl leading-relaxed">
                        Choose the meal periods your hostel needs and share the expected number of residents at each sitting.
                    </p>
                    <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                        {mealServices.map(meal => (
                            <li key={meal} className="rounded-2xl border-2 border-[#1e1b4b] bg-[#f0fdf4] px-4 py-3 font-bold">
                                {meal}
                            </li>
                        ))}
                    </ul>
                </section>

                <section aria-labelledby="operations-heading">
                    <h2 id="operations-heading" className="text-3xl font-black tracking-tight sm:text-4xl">
                        What we discuss before service starts
                    </h2>
                    <div className="mt-6 grid gap-5 lg:grid-cols-3">
                        {planningTopics.map(topic => (
                            <div key={topic.title} className="rounded-3xl border-2 border-[#1e1b4b] bg-[#fffbeb] p-6">
                                <h3 className="text-xl font-black">{topic.title}</h3>
                                <p className="mt-2 leading-relaxed">{topic.description}</p>
                            </div>
                        ))}
                    </div>
                </section>

                <section aria-labelledby="questions-heading">
                    <h2 id="questions-heading" className="text-3xl font-black tracking-tight sm:text-4xl">
                        Questions from hostel and procurement teams
                    </h2>
                    <dl className="mt-6 max-w-3xl divide-y divide-[#1e1b4b]/20">
                        {questions.map(({ question, answer }) => (
                            <div key={question} className="py-4">
                                <dt className="text-lg font-bold">{question}</dt>
                                <dd className="mt-1 leading-relaxed">{answer}</dd>
                            </div>
                        ))}
                    </dl>
                </section>

                <section className="rounded-[2rem] bg-[#1e1b4b] p-8 text-white sm:p-10">
                    <h2 className="text-3xl font-black tracking-tight">Tell us what your hostel needs</h2>
                    <p className="mt-3 max-w-2xl leading-relaxed">
                        Share the campus location, expected resident count, meals per day and target start date so we can discuss a proposal.
                    </p>
                    <Link
                        href="/contact"
                        className="mt-6 inline-flex rounded-full bg-[#4ACF50] px-6 py-3 font-black text-[#1e1b4b] hover:bg-[#6bdd70] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                    >
                        Request a Mess Proposal
                    </Link>
                </section>
            </div>
        </main>
    );
}
