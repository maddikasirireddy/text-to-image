import 'dotenv/config';

async function testFetch() {
  try {
    const response = await fetch(
      "https://router.huggingface.co/nscale/v1/images/generations",
      {
        headers: {
          Authorization: `Bearer ${process.env.VITE_HF_TOKEN}`,
          "Content-Type": "application/json",
        },
        method: "POST",
        body: JSON.stringify({
          response_format: "b64_json",
          prompt: "Astronaut riding a horse",
          model: "stabilityai/stable-diffusion-xl-base-1.0"
        }),
      }
    );

    const status = response.status;
    const body = await response.text();
    console.log("Status:", status);
    console.log("Body:", body);
  } catch (err) {
    console.error("Fetch Error:", err);
  }
}

testFetch();
