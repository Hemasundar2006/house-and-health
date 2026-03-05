import { Client } from '@gradio/client'

const DEFAULT_SPACE = 'hemasundarprojs/House_pred'
const DEFAULT_API_NAME = '/predict_price'

export async function predictHousePrice({
  bedrooms,
  bathrooms,
  square_feet,
  house_age,
  location_rating,
  space = import.meta.env.VITE_HF_SPACE || DEFAULT_SPACE,
  apiName = DEFAULT_API_NAME,
  hfToken = import.meta.env.VITE_HF_TOKEN || undefined
}) {
  const client = await Client.connect(space, hfToken ? { hf_token: hfToken } : undefined)
  const result = await client.predict(apiName, {
    bedrooms: Number(bedrooms),
    bathrooms: Number(bathrooms),
    square_feet: Number(square_feet),
    house_age: Number(house_age),
    location_rating: Number(location_rating)
  })

  return result?.data?.[0] ?? result?.data ?? ''
}

