from database import get_db_connection, row_to_dict, close_db_connection
from models import Skill, User, Offer, Request, SwapProposal


def get_all_users():
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute('SELECT * FROM users')
    rows = cursor.fetchall()
    close_db_connection(conn)
    return [row_to_dict(row) for row in rows]
  
def get_user_by_id(user_id: int):
  conn = get_db_connection()
  cursor = conn.cursor()
  cursor.execute('SELECT * FROM users WHERE id = ?', (user_id,))
  row = cursor.fetchone()
  user=row_to_dict(row)
  close_db_connection(conn)
  return user

def create_user(user: User):
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute("INSERT INTO users (name, city, rating, availability_hours_per_week) VALUES (?, ?, ?, ?)",
                   (user.name, user.city, user.rating, user.availability_hours_per_week))
    conn.commit()
    user_id = cursor.lastrowid
    close_db_connection(conn)
    return user_id
  
def delete_user(user_id: int):
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute('DELETE FROM users WHERE id = ?', (user_id,))
    conn.commit()
    close_db_connection(conn)
    
def update_user(user_id: int, user: User):
  conn = get_db_connection()
  cursor = conn.cursor()
  cursor.execute("UPDATE users SET name = ?, city = ?, rating = ?, availability_hours_per_week = ? WHERE id = ?",
                 (user.name, user.city, user.rating, user.availability_hours_per_week, user_id))
  conn.commit()
  close_db_connection(conn)
  
def get_users_filtered(city=None, min_rating=None, min_hours=None, sort=None, order=None,):
    conn = get_db_connection()
    cursor = conn.cursor()
    
    params = []
    conditions = []
    
    if city:
        conditions.append("city = ?")
        params.append(city)
    if min_rating is not None:
        conditions.append("rating >= ?")
        params.append(min_rating)
    if min_hours is not None:
        conditions.append("availability_hours_per_week >= ?")
        params.append(min_hours)
    if conditions:
        query = "SELECT * FROM users WHERE " + " AND ".join(conditions)
    else:
        query = "SELECT * FROM users"
    if sort in ['name', 'city', 'rating', 'availability_hours_per_week', 'created_at']:
        query += f" ORDER BY {sort}"
        if order in ['asc', 'desc']:
            query += f" {order.upper()}"
    cursor.execute(query, params)
    rows = cursor.fetchall()
    close_db_connection(conn)
    return [row_to_dict(row) for row in rows]
  
def get_user_details(user_id: int):
    conn = get_db_connection()
    cursor = conn.cursor()
    
    cursor.execute('SELECT * FROM users WHERE id = ?', (user_id,))
    user_row = cursor.fetchone()
    if not user_row:
        close_db_connection(conn)
        return None
    user = row_to_dict(user_row)

    cursor.execute('SELECT * FROM offers WHERE user_id = ?', (user_id,))
    offers_rows = cursor.fetchall()
    offers = [row_to_dict(row) for row in offers_rows]

    cursor.execute('SELECT * FROM requests WHERE user_id = ?', (user_id,))
    requests_rows = cursor.fetchall()
    requests = [row_to_dict(row) for row in requests_rows]

    avg_level = None
    if offers:
        avg_level = sum(offer['level'] for offer in offers) / len(offers)
    
    close_db_connection(conn)
    
    return {
        "user": user,
        "offers": offers,
        "requests": requests,
        "avg_level": avg_level
    }
    
def get_all_skills():
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute('SELECT * FROM skills')
    rows = cursor.fetchall()
    close_db_connection(conn)
    return [row_to_dict(row) for row in rows]

def create_skill(skill: Skill):
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute(
        "INSERT OR IGNORE INTO skills (name, category) VALUES (?, ?)",
        (skill.name, skill.category)
    )
    conn.commit()
    cursor.execute("SELECT id FROM skills WHERE name = ?", (skill.name,))
    skill_id = cursor.fetchone()[0]

    cursor.close()
    close_db_connection(conn)
    return skill_id

def get_skills_filtered(category=None, search=None):
    conn = get_db_connection()
    cursor = conn.cursor()
    
    params = []
    conditions = []
    
    if category:
        conditions.append("category = ?")
        params.append(category)
    if search:
        conditions.append("name LIKE ?")
        params.append(f"%{search}%")
    if conditions:
        query = "SELECT * FROM skills WHERE " + " AND ".join(conditions)
    else:
        query = "SELECT * FROM skills"
    
    cursor.execute(query, params)
    rows = cursor.fetchall()
    close_db_connection(conn)
    return [row_to_dict(row) for row in rows]

def get_popular_skills():
    conn = get_db_connection()
    cursor = conn.cursor()
    
    cursor.execute('''
        SELECT s.id, s.name, s.category,
               (SELECT COUNT(*) FROM offers o WHERE o.skill_id = s.id) AS offers_count,
               (SELECT COUNT(*) FROM requests r WHERE r.skill_id = s.id) AS requests_count
        FROM skills s
        ORDER BY offers_count DESC, requests_count DESC
        LIMIT 5
    ''')
    
    rows = cursor.fetchall()
    close_db_connection(conn)
    
    popular_skills = []
    for row in rows:
        skill = row_to_dict(row)
        skill['demand_supply_ratio'] = skill['requests_count'] / skill['offers_count'] if skill['offers_count'] > 0 else None
        popular_skills.append(skill)
    
    return popular_skills

def get_skill_by_id(skill_id: int):
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute('SELECT * FROM skills WHERE id = ?', (skill_id,))
    row = cursor.fetchone()
    close_db_connection(conn)
    if row:
        return row_to_dict(row)
    return None

def delete_skill(skill_id: int):
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute('DELETE FROM skills WHERE id = ?', (skill_id,))
    conn.commit()
    close_db_connection(conn)
    
def update_skill(skill_id: int, skill: Skill):
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute("UPDATE skills SET name = ?, category = ? WHERE id = ?",
                   (skill.name, skill.category, skill_id))
    conn.commit()
    close_db_connection(conn)

def get_skill_details(skill_id: int):
    conn = get_db_connection()
    cursor = conn.cursor()

    cursor.execute('SELECT * FROM skills WHERE id = ?', (skill_id,))
    skill_row = cursor.fetchone()
    if not skill_row:
        close_db_connection(conn)
        return None
    skill = row_to_dict(skill_row)

    cursor.execute('SELECT COUNT(*) FROM offers WHERE skill_id = ?', (skill_id,))
    offers_count = cursor.fetchone()[0]

    cursor.execute('SELECT COUNT(*) FROM requests WHERE skill_id = ?', (skill_id,))
    requests_count = cursor.fetchone()[0]
    
    close_db_connection(conn)
    
    skill['offers_count'] = offers_count
    skill['requests_count'] = requests_count
    skill['demand_supply_ratio'] = requests_count / offers_count if offers_count > 0 else None
    
    return skill

def get_all_offers():
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute('SELECT * FROM offers')
    rows = cursor.fetchall()
    close_db_connection(conn)
    return [row_to_dict(row) for row in rows]

def create_offer(offer: Offer):
    conn = get_db_connection()
    cursor = conn.cursor()
    if offer.level <1 or offer.level>5:
        raise ValueError("Level must be 1-5")
    cursor.execute("INSERT INTO offers (user_id, skill_id, level, description, is_active) VALUES (?, ?, ?, ?, ?)",
                   (offer.user_id, offer.skill_id, offer.level, offer.description, offer.is_active))
    conn.commit()
    offer_id = cursor.lastrowid
    close_db_connection(conn)
    return offer_id

def delete_offer(offer_id: int):
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute('DELETE FROM offers WHERE id = ?', (offer_id,))
    conn.commit()
    close_db_connection(conn)

def update_offer(offer_id: int, offer: Offer):
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute("UPDATE offers SET user_id = ?, skill_id = ?, level = ?, description = ?, is_active = ? WHERE id = ?",
                   (offer.user_id, offer.skill_id, offer.level, offer.description, offer.is_active, offer_id))
    conn.commit()
    close_db_connection(conn)
    
def get_offers_filtered(min_level=None, city=None, is_active=None, min_user_rating=None):
    conn = get_db_connection()
    cursor = conn.cursor()
    
    params = []
    conditions = []
    
    if min_level is not None:
        conditions.append("level >= ?")
        params.append(min_level)
    if city:
        conditions.append("user_id IN (SELECT id FROM users WHERE city = ?)")
        params.append(city)
    if is_active is not None:
        conditions.append("is_active = ?")
        params.append(is_active)
    if min_user_rating is not None:
        conditions.append("user_id IN (SELECT id FROM users WHERE rating >= ?)")
        params.append(min_user_rating)
    
    if conditions:
        query = "SELECT * FROM offers WHERE " + " AND ".join(conditions)
    else:
        query = "SELECT * FROM offers"
    
    cursor.execute(query, params)
    rows = cursor.fetchall()
    close_db_connection(conn)
    return [row_to_dict(row) for row in rows]

def get_offer_details(offer_id: int):
    conn = get_db_connection()
    cursor = conn.cursor()

    cursor.execute('SELECT * FROM offers WHERE id = ?', (offer_id,))
    offer_row = cursor.fetchone()
    if not offer_row:
        close_db_connection(conn)
        return None
    offer = row_to_dict(offer_row)

    cursor.execute('SELECT * FROM users WHERE id = ?', (offer['user_id'],))
    user_row = cursor.fetchone()
    user = row_to_dict(user_row) if user_row else None

    cursor.execute('SELECT * FROM skills WHERE id = ?', (offer['skill_id'],))
    skill_row = cursor.fetchone()
    skill = row_to_dict(skill_row) if skill_row else None

    cursor.execute('SELECT COUNT(*) FROM requests WHERE skill_id = ? AND min_level <= ?', (offer['skill_id'], offer['level']))
    matching_requests_count = cursor.fetchone()[0]
    
    close_db_connection(conn)
    
    return {
        "offer": offer,
        "user": user,
        "skill": skill,
        "matching_requests_count": matching_requests_count
    }
    
def get_all_requests():
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute('SELECT * FROM requests')
    rows = cursor.fetchall()
    close_db_connection(conn)
    return [row_to_dict(row) for row in rows]

def create_request(request: Request):
    conn = get_db_connection()
    cursor = conn.cursor()
    if request.urgency not in ['low','medium','high']:
        raise ValueError("Select one of the following urgency levels: low, medium, high")
    cursor.execute("INSERT INTO requests (user_id, skill_id, min_level, urgency) VALUES (?, ?, ?, ?)",
                   (request.user_id, request.skill_id, request.min_level, request.urgency))
    conn.commit()
    request_id = cursor.lastrowid
    close_db_connection(conn)
    return request_id

def get_requests_filtered(skill=None, min_level=None, urgency=None, city=None):
    conn = get_db_connection()
    cursor = conn.cursor()
    
    params = []
    conditions = []
    
    if skill:
        conditions.append("skill_id IN (SELECT id FROM skills WHERE name = ?)")
        params.append(skill)
    if min_level is not None:
        conditions.append("min_level >= ?")
        params.append(min_level)
    if urgency:
        conditions.append("urgency = ?")
        params.append(urgency)
    if city:
        conditions.append("user_id IN (SELECT id FROM users WHERE city = ?)")
        params.append(city)
    
    if conditions:
        query = "SELECT * FROM requests WHERE " + " AND ".join(conditions)
    else:
        query = "SELECT * FROM requests"
    
    cursor.execute(query, params)
    rows = cursor.fetchall()
    close_db_connection(conn)
    return [row_to_dict(row) for row in rows]

def get_request_details(request_id: int):
    conn = get_db_connection()
    cursor = conn.cursor()

    cursor.execute('SELECT * FROM requests WHERE id = ?', (request_id,))
    request_row = cursor.fetchone()
    if not request_row:
        close_db_connection(conn)
        return None
    request = row_to_dict(request_row)

    cursor.execute('SELECT * FROM users WHERE id = ?', (request['user_id'],))
    user_row = cursor.fetchone()
    user = row_to_dict(user_row) if user_row else None

    cursor.execute('SELECT * FROM skills WHERE id = ?', (request['skill_id'],))
    skill_row = cursor.fetchone()
    skill = row_to_dict(skill_row) if skill_row else None

    cursor.execute('SELECT COUNT(*) FROM offers WHERE skill_id = ? AND level >= ?', (request['skill_id'], request['min_level']))
    matching_offers_count = cursor.fetchone()[0]
    
    close_db_connection(conn)
    
    return {
        "request": request,
        "user": user,
        "skill": skill,
        "matching_offers_count": matching_offers_count
    }
    
def delete_request(request_id: int):
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute('DELETE FROM requests WHERE id = ?', (request_id,))
    conn.commit()
    close_db_connection(conn)
    
def update_request(request_id: int, request: Request):
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute("UPDATE requests SET user_id = ?, skill_id = ?, min_level = ?, urgency = ? WHERE id = ?",
                   (request.user_id, request.skill_id, request.min_level, request.urgency, request_id))
    conn.commit()
    close_db_connection(conn)
    
def get_all_swap_proposals():
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute('SELECT * FROM swap_proposals')
    rows = cursor.fetchall()
    close_db_connection(conn)
    return [row_to_dict(row) for row in rows]

def create_swap_proposal(proposal: SwapProposal):
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute("INSERT INTO swap_proposals (offer_id, request_id, message, status, proposed_hours) VALUES (?, ?, ?, ?, ?)",
                   (proposal.offer_id, proposal.request_id, proposal.message, proposal.status, proposal.proposed_hours))
    conn.commit()
    proposal_id = cursor.lastrowid
    close_db_connection(conn)
    return proposal_id

def get_swap_proposals_filtered(status=None, skill=None, city=None, min_hours=None):
    conn = get_db_connection()
    cursor = conn.cursor()
    
    params = []
    conditions = []
    
    if status:
        conditions.append("status = ?")
        params.append(status)
    if skill:
        conditions.append("offer_id IN (SELECT o.id FROM offers o JOIN skills s ON o.skill_id = s.id WHERE s.name = ?)")
        params.append(skill)
    if city:
        conditions.append("offer_id IN (SELECT o.id FROM offers o JOIN users u ON o.user_id = u.id WHERE u.city = ?)")
        params.append(city)
    if min_hours is not None:
        conditions.append("proposed_hours >= ?")
        params.append(min_hours)
    
    if conditions:
        query = "SELECT * FROM swap_proposals WHERE " + " AND ".join(conditions)
    else:
        query = "SELECT * FROM swap_proposals"
    
    cursor.execute(query, params)
    rows = cursor.fetchall()
    close_db_connection(conn)
    return [row_to_dict(row) for row in rows]

def update_swap_proposal(proposal_id: int, proposal: SwapProposal):
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute("UPDATE swap_proposals SET offer_id = ?, request_id = ?, message = ?, status = ?, proposed_hours = ? WHERE id = ?",
                   (proposal.offer_id, proposal.request_id, proposal.message, proposal.status, proposal.proposed_hours, proposal_id))
    conn.commit()
    close_db_connection(conn)
    
def delete_swap_proposal(proposal_id: int):
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute('DELETE FROM swap_proposals WHERE id = ?', (proposal_id,))
    conn.commit()
    close_db_connection(conn)
    
def get_swap_proposal_details(proposal_id: int):
    conn = get_db_connection()
    cursor = conn.cursor()

    cursor.execute('SELECT * FROM swap_proposals WHERE id = ?', (proposal_id,))
    proposal_row = cursor.fetchone()
    if not proposal_row:
        close_db_connection(conn)
        return None
    proposal = row_to_dict(proposal_row)

    cursor.execute('SELECT * FROM offers WHERE id = ?', (proposal['offer_id'],))
    offer_row = cursor.fetchone()
    offer = row_to_dict(offer_row) if offer_row else None

    cursor.execute('SELECT * FROM requests WHERE id = ?', (proposal['request_id'],))
    request_row = cursor.fetchone()
    request = row_to_dict(request_row) if request_row else None
    
    close_db_connection(conn)
    
    return {
        "proposal": proposal,
        "offer": offer,
        "request": request
    }
    
def get_matching():
    conn = get_db_connection()
    cursor = conn.cursor()
    
    cursor.execute('''
        SELECT o.id AS offer_id, r.id AS request_id,
               s.name AS skill_name, u.city AS city,
               o.level AS offer_level, r.min_level AS request_min_level,
               u.rating AS user_rating,
               (CASE 
                    WHEN o.level >= r.min_level THEN 50 
                    ELSE 0
                END) +
               (CASE
                    WHEN u.city = (SELECT city FROM users WHERE id = r.user_id) THEN 30 
                    ELSE 0
                END) +
                (CASE
                      WHEN o.user_id != r.user_id THEN 20 
                      ELSE 0
                 END) AS compatibility_score
        FROM offers o
        JOIN requests r ON o.skill_id = r.skill_id
        JOIN skills s ON o.skill_id = s.id
        JOIN users u ON o.user_id = u.id
        WHERE o.level >= r.min_level
          AND u.city = (SELECT city FROM users WHERE id = r.user_id)
          AND o.user_id != r.user_id
    ''')
    
    rows = cursor.fetchall()
    close_db_connection(conn)
    return [row_to_dict(row) for row in rows]

def get_market_analytics():
    conn = get_db_connection()
    cursor = conn.cursor()

    cursor.execute('SELECT COUNT(*) FROM users')
    total_users = cursor.fetchone()[0]

    cursor.execute('SELECT COUNT(*) FROM offers')
    total_offers = cursor.fetchone()[0]
    
    cursor.execute('SELECT COUNT(*) FROM requests')
    total_requests = cursor.fetchone()[0]
    
    cursor.execute('''
        SELECT s.name, COUNT(r.id) AS requests_count
        FROM skills s
        JOIN requests r ON s.id = r.skill_id
        GROUP BY s.id
        ORDER BY requests_count DESC
        LIMIT 5
    ''')
    top_5_demanded_skills = [row_to_dict(row) for row in cursor.fetchall()]
    
    cursor.execute('''
        SELECT s.name,
               (SELECT COUNT(*) FROM requests r WHERE r.skill_id = s.id) AS requests_count,
               (SELECT COUNT(*) FROM offers o WHERE o.skill_id = s.id) AS offers_count,
               CASE 
                   WHEN (SELECT COUNT(*) FROM offers o WHERE o.skill_id = s.id) > 0 THEN 
                       CAST((SELECT COUNT(*) FROM requests r WHERE r.skill_id = s.id) AS FLOAT) / (SELECT COUNT(*) FROM offers o WHERE o.skill_id = s.id)
                   ELSE NULL
               END AS demand_supply_ratio
        FROM skills s
        ORDER BY demand_supply_ratio DESC NULLS LAST
        LIMIT 5
    ''')
    most_unbalanced_skills = [row_to_dict(row) for row in cursor.fetchall()]
    
    close_db_connection(conn)
    
    return {
        "total_users": total_users,
        "total_offers": total_offers,
        "total_requests": total_requests,
        "top_5_demanded_skills": top_5_demanded_skills,
        "most_unbalanced_skills": most_unbalanced_skills
    }
    
def get_user_dashboard(user_id: int):
    conn = get_db_connection()
    cursor = conn.cursor()
    
    cursor.execute('SELECT * FROM offers WHERE user_id = ? AND is_active = 1', (user_id,))
    active_offers = [row_to_dict(row) for row in cursor.fetchall()]
    
    cursor.execute('SELECT * FROM requests WHERE user_id = ?', (user_id,))
    active_requests = [row_to_dict(row) for row in cursor.fetchall()]
    
    cursor.execute('''
        SELECT sp.*, o.skill_id
        FROM swap_proposals sp
        JOIN offers o ON sp.offer_id = o.id
        WHERE o.user_id = ?
    ''', (user_id,))
    received_proposals = [row_to_dict(row) for row in cursor.fetchall()]
    
    cursor.execute('''
        SELECT sp.*, r.skill_id
        FROM swap_proposals sp
        JOIN requests r ON sp.request_id = r.id
        WHERE r.user_id = ?
    ''', (user_id,))
    sent_proposals = [row_to_dict(row) for row in cursor.fetchall()]
    
    total_proposals = len(received_proposals) + len(sent_proposals)
    accepted_proposals = sum(1 for p in received_proposals + sent_proposals if p['status'] == 'accepted')
    success_rate = accepted_proposals / total_proposals * 100 if total_proposals > 0 else None
    
    close_db_connection(conn)
    
    return {
        "active_offers": active_offers,
        "active_requests": active_requests,
        "received_proposals": received_proposals,
        "sent_proposals": sent_proposals,
        "success_rate": success_rate
    }
    
def get_recommendations(user_id: int):
    conn = get_db_connection()
    cursor = conn.cursor()
    
    cursor.execute('SELECT * FROM offers WHERE user_id = ?', (user_id,))
    user_offers = [row_to_dict(row) for row in cursor.fetchall()]
    
    if not user_offers:
        close_db_connection(conn)
        return []
    
    skill_ids = [offer['skill_id'] for offer in user_offers]
    min_levels = [offer['level'] for offer in user_offers]
    
    cursor.execute(f'''
        SELECT o.*, u.rating
        FROM offers o
        JOIN users u ON o.user_id = u.id
        WHERE o.skill_id IN ({','.join('?' for _ in skill_ids)}) 
          AND o.level >= ? 
          AND o.user_id != ?
        ORDER BY u.rating DESC, o.level DESC
    ''', (*skill_ids, min(min_levels), user_id))
    recommendations = [row_to_dict(row) for row in cursor.fetchall()]
    close_db_connection(conn)
    return recommendations


    
    
