import Button from "./Button";

function Intro() {
  return (
    <section className="intro-sec">
      <div className="section-wrapper">
        <div className="left">
          <h1>Next generation digital banking</h1>
          <p>
            Take your financial life online. Your Digitalbank account will be a
            one-stop-shop for spending, saving, budgeting, investing, and much
            more.
          </p>
          <Button />
        </div>
      </div>
    </section>
  );
}

export default Intro;
