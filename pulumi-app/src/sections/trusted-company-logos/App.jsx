const companies = [
  {
    "name": "Snowflake",
    "file": "snowflake.2ecda94805fd1e5bd04f9215a785eeae148ac266841e761bb40cd06d3d1687b2.svg",
    "href": "https://www.pulumi.com/customers/snowflake/",
    "aspect": 2.03,
    "scale": 1
  },
  {
    "name": "NVIDIA",
    "file": "nvidia.74b6b24b3025206c089e3d9b51143a3b688278ea8e1729ce34cad58971b267ff.svg",
    "href": "https://www.pulumi.com/customers/",
    "aspect": 3.38,
    "scale": 1
  },
  {
    "name": "BMW Group",
    "file": "bmw.37bd6b52ec71237ba6852c4fba5398d26dff2631620334cc21fd497ee559da11.svg",
    "href": "https://www.pulumi.com/customers/bmw/",
    "aspect": 2.8,
    "scale": 1.25
  },
  {
    "name": "Mercedes-Benz R&D NA",
    "file": "mercedes-benz_hu_ea053e61840537ad.c0a6ce1cf72feade3e97455e6843913f221c438292e6d3aa34f1678571be2249.webp",
    "href": "https://www.pulumi.com/customers/mercedes-benz/",
    "aspect": 2.33,
    "scale": 1.5
  },
  {
    "name": "Atlassian",
    "file": "atlassian.045c4fdb14a89a31b9e0cd259542328b7023d1fafb17be859f7da4faddec1393.svg",
    "href": "https://www.pulumi.com/customers/atlassian/",
    "aspect": 2.84,
    "scale": 1
  },
  {
    "name": "Unity",
    "file": "unity.08a80f6c306544262b658adf34b09e798be84b5fbfabd3ffc4a3c4bbfa7d089e.svg",
    "href": "https://www.pulumi.com/customers/unity/",
    "aspect": 1.65,
    "scale": 1
  },
  {
    "name": "Docker",
    "file": "docker.f7583872bce3eed67d102338eb8619c01faac9f3db885a7bb14be749ebc51bfd.svg",
    "href": "https://www.pulumi.com/customers/",
    "aspect": 2.1,
    "scale": 1
  },
  {
    "name": "Typesafe AI",
    "file": "typesafe-ai.20512f501200dccfaa1c4106c8118ac9bdd21f31e2db59880479692fba1e0e66.svg",
    "href": "https://www.pulumi.com/customers/",
    "aspect": 2.14,
    "scale": 1
  },
  {
    "name": "Supabase",
    "file": "supabase.88cde3b50a03cbbdfa9874d460046d87ef835cc99f8947dd9d07c94448ac92b4.svg",
    "href": "https://www.pulumi.com/customers/supabase/",
    "aspect": 2.14,
    "scale": 1
  },
  {
    "name": "Midjourney",
    "file": "midjourney.43f5ab7211a318c720a7add14fa0041e55ff96a8db96cb0be9f8c94abd6f493d.svg",
    "href": "https://www.pulumi.com/customers/",
    "aspect": 2.18,
    "scale": 1
  },
  {
    "name": "Pydantic",
    "file": "pydantic.e7116696bbc4d95e0536a8c8bbf2124d068091774a097ad696982c0656a5b1b4.svg",
    "href": "https://www.pulumi.com/customers/",
    "aspect": 2.25,
    "scale": 1
  },
  {
    "name": "Moderna",
    "file": "moderna.20a3701265392e38e969a2c8fbfa9dae7599e5c7da611aac46208569aacb2a83.svg",
    "href": "https://www.pulumi.com/customers/",
    "aspect": 2.11,
    "scale": 1
  }
];
export default function App() {
  return <main className="trusted-section">
    <section id="logos" aria-label="Trusted companies" className="logo-section">
      <div className="section-header-tag-wrap"><a className="section-header-tag-line" href="https://www.pulumi.com/customers">Trusted by over 4,000 innovative companies</a></div>
      <div className="customer-grid-clip"><div className="customer-logo-grid">
        {companies.map(company => <a key={company.name} className="customer-logo-grid-cell" href={company.href} aria-label={company.name}>
          <img className="customer-logo" src={`https://assets.21st.dev/42nd/studio/c9c78577e6df21dc9e1cad4d839fd6f47aaa19d7968e0382af54addbeeb7072b/assets/${company.file}`} alt={`${company.name} logo`} style={{'--logo-aspect-root': company.aspect, '--logo-scale':company.scale}} />
        </a>)}
      </div></div>
    </section>
  </main>;
}
