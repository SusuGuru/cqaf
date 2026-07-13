from app.services.metrics_engine import retention_score


def calculate_retention(quizzes):

    immediate = None
    delayed = None


    for quiz in quizzes:

        if quiz.quiz_type == "immediate":
            immediate = quiz.score

        if quiz.quiz_type == "delayed":
            delayed = quiz.score


    if immediate is None or delayed is None:
        return 0


    return retention_score(
        immediate,
        delayed,
        24,
        1
    )



def calculate_attention(events, interventions):

    if not events:
        return 0


    positive_events = 0


    for event in events:

        if event.event_type in [
            "lesson_start",
            "lesson_complete",
            "quiz_submit"
        ]:
            positive_events += 1


    score = positive_events / len(events)


    penalty = len(interventions) * 0.05


    final_score = score - penalty


    if final_score < 0:
        final_score = 0


    return round(
        final_score,
        3
    )