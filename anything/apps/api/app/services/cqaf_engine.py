import time


# Stores learning progress per session
sessions = {}


def initialize_session(session_id):
    """
    Creates CQAF tracking state for a learner session.
    """

    sessions[session_id] = {
        "current_step": 1,
        "last_interaction": time.time(),
        "interventions": 0
    }


def can_navigate(session_id, target_step):
    """
    Prevents learners from skipping ahead.
    """

    if session_id not in sessions:
        initialize_session(session_id)


    return target_step == sessions[session_id]["current_step"]



def complete_step(session_id):
    """
    Moves learner to the next learning step.
    """

    if session_id not in sessions:
        initialize_session(session_id)


    sessions[session_id]["current_step"] += 1
    sessions[session_id]["last_interaction"] = time.time()



def update_interaction(session_id):
    """
    Updates learner activity time.
    """

    if session_id not in sessions:
        initialize_session(session_id)


    sessions[session_id]["last_interaction"] = time.time()



def is_idle(session_id):
    """
    Detects inactivity.

    Threshold:
    60 seconds
    """

    if session_id not in sessions:
        initialize_session(session_id)


    elapsed = (
        time.time()
        -
        sessions[session_id]["last_interaction"]
    )


    return elapsed > 60



def get_intervention(session_id):
    """
    Generates CQAF re-engagement intervention.
    """

    if is_idle(session_id):

        sessions[session_id]["interventions"] += 1

        return {
            "type": "reengagement_prompt",
            "message": "You have been inactive. Continue learning.",
            "active": True
        }


    return {
        "active": False
    }



def get_session_state(session_id):

    if session_id not in sessions:
        initialize_session(session_id)


    return sessions[session_id]