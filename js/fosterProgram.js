// uses objects to store the data and content about the foster program overview

const data = [
  {
    title: 'Your responsibility',
    images: ['./assets/images/rescue-feature-large_c.png', './assets/images/rescue-feature-small_c.png'],
    altText: 'Man in wheelchair in a park enjoying the day with his dog',
    description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Illum corporis vitae eos dignissimos, itaque atque minima soluta facilis quibusdam, incidunt magnam aliquid possimus aperiam? Recusandae voluptas culpa harum. Necessitatibus, aliquam Lorem ipsum dolor sit amet consectetur adipisicing elit. Soluta sint quas quae aliquam adipisci, consequuntur nemo, tempore cupiditate, quam nulla quia non assumenda quo eos illum officiis? Libero, dolorum quas!'
  },
  {
    title: 'Your responsibility',
    picture: ['../assets/images/rescue-feature-large_c.png', './assets/images/rescue-feature-small_c.png'],
    altText: 'Man in wheelchair in a park enjoying the day with his dog',
    description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Illum corporis vitae eos dignissimos, itaque atque minima soluta facilis quibusdam, incidunt magnam aliquid possimus aperiam? Recusandae voluptas culpa harum. Necessitatibus, aliquam Lorem ipsum dolor sit amet consectetur adipisicing elit. Soluta sint quas quae aliquam adipisci, consequuntur nemo, tempore cupiditate, quam nulla quia non assumenda quo eos illum officiis? Libero, dolorum quas!'
  },
  {
    title: 'Your responsibility',
    picture: ['/assets/images/rescue-feature-large_c.png', './assets/images/rescue-feature-small_c.png'],
    altText: 'Man in wheelchair in a park enjoying the day with his dog',
    description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Illum corporis vitae eos dignissimos, itaque atque minima soluta facilis quibusdam, incidunt magnam aliquid possimus aperiam? Recusandae voluptas culpa harum. Necessitatibus, aliquam Lorem ipsum dolor sit amet consectetur adipisicing elit. Soluta sint quas quae aliquam adipisci, consequuntur nemo, tempore cupiditate, quam nulla quia non assumenda quo eos illum officiis? Libero, dolorum quas!'
  }
]





function renderFirstElement() {
  console.log('hello', data)
  console.log('hello', data[0])
  const element = data[0]
  console.log('img',element.images[0])
  return `
  <section>
    <h3>${element.title}</h3>
    <picture>
      <source srcset="${element.images[0]}" type="${element.altText}">
      <img src="${element.images[1]}" alt="${element.altText}">
    </picture>
  </section>
  <p>${element.description}</p>
  `;

}



document.getElementById("main-items").innerHTML = renderFirstElement();
