def calculate_quality(ph: float, temperature: float, weight: float):

    score = 100

    # pH impact
    if ph < 6.5 or ph > 7.5:
        score -= 25

    # Temperature impact
    if temperature > 10:
        score -= 30

    # Weight impact (very high weight may reduce freshness)
    if weight > 50:
        score -= 10

    # Clamp score
    if score < 0:
        score = 0

    return score
