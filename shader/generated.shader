void mainImage(out vec4 fragColor, in vec2 fragCoord) {
    // Normalized pixel coordinates (from 0 to 1)
    vec2 uv = fragCoord / iResolution.xy;

    // Enhanced base color for a deeper water look
    vec3 col = vec3(0.1, 0.2, 0.3);

    // Intensifying wave effects
    float waveStrength = 0.1; // Increase wave strength for more noticeable movement
    float wave = sin(uv.y * 8.0 + iTime * 0.5) * waveStrength;
    wave += sin(uv.y * 25.0 + iTime * 2.0) * (waveStrength * 0.5);
    vec2 waveUV = uv + vec2(wave, wave);

    // Enhanced light reflections on water
    float lightReflection = sin(waveUV.x * 50.0 + waveUV.y * 50.0 + iTime) * 0.1; // More pronounced reflections
    lightReflection += sin(waveUV.x * 80.0 + waveUV.y * 80.0 + iTime * 2.0) * 0.07; // Adding complexity to reflections

    // Combining wave and light reflection effects with more intensity
    col += vec3(lightReflection * 0.75, lightReflection * 0.85, lightReflection * 1.0);

    // Adjusting overall brightness and color to enhance the water effect
    col = mix(col, vec3(0.1, 0.2, 0.3), 0.7); // Making the effect more pronounced

    // Output to screen
    fragColor = vec4(col, 1.0);
}
