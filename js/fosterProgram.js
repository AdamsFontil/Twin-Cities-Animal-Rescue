// uses objects to store the data and content about the foster program overview

const data = [
  {
    title: 'Your responsibility',
    images: ['./assets/images/rescue-feature-large_c.png', './assets/images/rescue-feature-small_c.png'],
    altText: 'Man in wheelchair in a park enjoying the day with his dog',
    description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Illum corporis vitae eos dignissimos, itaque atque minima soluta facilis quibusdam, incidunt magnam aliquid possimus aperiam? Recusandae voluptas culpa harum. Necessitatibus, aliquam Lorem ipsum dolor sit amet consectetur adipisicing elit. Soluta sint quas quae aliquam adipisci, consequuntur nemo, tempore cupiditate, quam nulla quia non assumenda quo eos illum officiis? Libero, dolorum quas!'
  },
  {
    title: 'Our Adoptees',
    images: ['./assets/images/rescue-pet-spotlight_c.png'],
    altText: 'very adorable kitten ready to be adopted',
    description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Nulla mollitia aut incidunt consectetur obcaecati iste tenetur reprehenderit quidem. Placeat ipsam veritatis qui quidem quisquam laudantium asperiores suscipit tempora officia eos.'
  },
  {
    title: 'Your Benefits',
    images: ['./assets/images/rescue-pet_c.png'],
    altText: 'Man in wheelchair in a park enjoying the day with his dog',
    description: ['A wonderful pet', 'Free petcare for a year', 'Enrollment in our annual TC retreats', 'Entry in quarterly pet treats giveaways', 'Thank from TC and our team']
  }
]





function renderArticles() {
  const element = data[0]
  const element1 = data[1]
  const element2 = data[2]
  console.log('img',element.images[0])
  return `
  <article>
    <section>
      <h3>${element.title}</h3>
      <picture>
        <source srcset="${element.images[0]}" type="${element.altText}">
        <img src="${element.images[1]}" alt="${element.altText}">
      </picture>
    </section>
    <p>${element.description}</p>
  </article>

  <article>
    <section>
      <h3>${element1.title}</h3>
      <img src="${element1.images[0]}" alt="${element1.altText}">
    </section>
    <p>${element1.description}</p>
  </article>

  <article>
    <section>
      <h3>${element2.title}</h3>
      <img src="${element2.images[0]}" alt="${element2.altText}">
    </section>
    <ul>
      ${element2.description.map(item => `<li>${item}</li>`).join('')}
    </ul>
  </article>
  `;
}




document.getElementById("main-items").innerHTML = renderArticles()
