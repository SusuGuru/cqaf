import math


def attention_score(events):

    if not events:
        return 0


    useful_events = [
        e for e in events
        if e.event_type in [
            "lesson_start",
            "lesson_complete",
            "quiz_submit"
        ]
    ]


    score = len(useful_events) / len(events)


    return round(score,3)



def retention_score(
    immediate,
    delayed,
    time_gap_hours,
    reinforcement
):

    if immediate == 0:
        return 0


    ratio = delayed / immediate


    decay = math.exp(
        -0.05 * time_gap_hours
    )


    reinforce = 1 / (
        1 + reinforcement
    )


    score = (
        ratio * 0.5 +
        decay * 0.3 +
        reinforce * 0.2
    )


    return round(
        score,
        3
    )