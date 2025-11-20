import bankingImg from "../assets/icon-online.svg";
import budgetingImg from "../assets/icon-budgeting.svg";
import onboardingImg from "../assets/icon-onboarding.svg";
import apiImg from "../assets/icon-api.svg";

function SecondSec() {
  const cards = [
    {
      image: bankingImg,
      title: "Online Banking",
      description:
        "Our modern web and mobile applications allow you to keep track of your finances wherever you are in the world.",
    },
    {
      image: budgetingImg,
      title: "Simple Budgeting",
      description:
        "See exactly where your money goes each month. Receive notifications when you’re close to hitting your limits.",
    },
    {
      image: onboardingImg,
      title: "Fast Onboarding",
      description:
        "We don’t do branches. Open your account in minutes online and start taking control of your finances right away.",
    },
    {
      image: apiImg,
      title: "Open API",
      description:
        "Manage your savings, investments, pension, and much more from one account. Tracking your money has never been easier.",
    },
  ];

  return (
    <section className="second-sec">
      <div className="section-wrapper">
        <h2>Why choose Digitalbank?</h2>
        <p>
          We leverage Open Banking to turn your bank account into your financial
          hub. Control your finances like never before.
        </p>
        <div className="cards-container">
          {cards.map((card, index) => (
            <div className="card" key={index}>
              <img src={card.image} alt={card.image} />
              <h3>{card.title}</h3>
              <p>{card.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default SecondSec;
