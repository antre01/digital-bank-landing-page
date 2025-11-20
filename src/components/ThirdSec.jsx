import currencyImg from "../assets/image-currency.jpg";
import restaurantImg from "../assets/image-restaurant.jpg";
import planeImg from "../assets/image-plane.jpg";
import confettiImg from "../assets/image-confetti.jpg";

function ThirdSec() {
  const articles = [
    {
      image: currencyImg,
      author: "Claire Robinson",
      title: "Receive money in any currency with no fees",
      text: "The world is getting smaller and we’re becoming more mobile. So why should you be forced to only receive money in a single …",
    },
    {
      image: restaurantImg,
      author: "Wilson Hutton",
      title: "Treat yourself without worrying about money",
      text: "Our simple budgeting feature allows you to separate out your spending and set realistic limits each month. That means you …",
    },
    {
      image: planeImg,
      author: "Wilson Hutton",
      title: "Take your Digitalbank card wherever you go",
      text: "We want you to enjoy your travels. This is why we don’t charge any fees on purchases while you’re abroad. We’ll even show you …",
    },
    {
      image: confettiImg,
      author: "Claire Robinson",
      title: "Our invite-only Beta accounts are now live!",
      text: "After a lot of hard work by the whole team, we’re excited to launch our closed beta. It’s easy to request an invite through the site ...",
    },
  ];

  return (
    <section className="third-sec">
      <div className="section-wrapper">
        <h2>Latest Articles</h2>
        <div className="articles-container">
          {articles.map((article, index) => (
            <div className="article" key={index}>
              <img src={article.image} alt={article.image} />
              <article>
                <p className="author">By {article.author}</p>
                <h4>{article.title}</h4>
                <p>{article.text}</p>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ThirdSec;
